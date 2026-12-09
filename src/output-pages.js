/**
 * 成品页序列（Output Pages）
 *
 * 「导出前排序」与「导出」的统一数据模型。
 *
 * 背景：一个源页经过分割线切割后会变成 N 张 A4 成品页（每栏一张）。
 * 排序面板应该显示并排序这些**成品页**，而不是原始源页；导出也必须按
 * 成品页顺序输出。因此这里把"成品页"作为一等公民：
 *
 *   outputPages = [{ docId, localPage, sliceIndex, sliceRange }, ...]
 *
 *   - docId / localPage : 来自哪个文件的第几页
 *   - sliceIndex        : 该页切割后的第几栏（0-based）
 *   - sliceRange        : [x0, x1] 横向切割区间（比例 0~1）
 *
 * 顺序 = 数组顺序。删除一个成品页 = 从数组移除一项。
 *
 * 配置指纹：分割线 / 密封线 / 旋转 / 擦除 / 输出比例 任一变化都会改变
 * 成品页的内容或数量，此时必须重建序列，否则 sliceIndex 会与新的切割结果错位。
 * 用 ensureOutputPages() 在打开面板 / 导出前校验并按需重建。
 */
import { state } from './state.js';
import { elements } from './dom.js';
import { getPageSource } from './documents.js';
import { getPageConfig } from './editor.js';
import { getSliceRanges, getVerticalRange, computePlacement, A4_WIDTH, A4_HEIGHT } from './export-geometry.js';
import { getPageRaster, getPageSize } from './page-raster.js';
import { rotateCanvas, buildEraseOverlay } from './utils.js';

/** A4 竖版宽高比 */
const ASPECT = A4_WIDTH / A4_HEIGHT;

/** 缩略图渲染目标宽度（像素），越大越清晰也越慢 */
const THUMB_WIDTH = 132;

/* ------------------------------------------------------------------ */
/* 配置指纹                                                            */
/* ------------------------------------------------------------------ */

/**
 * 计算当前所有页面的"切割相关配置"指纹。
 * 只要它变化，成品页的内容或数量就可能变化，需要重建序列。
 * 纳入：分割线、密封区域（左右 + 上下）、旋转角、输出比例、导出摆放模式。
 * 擦除（masks / strokes）虽影响画面，但不改变"页的存在与顺序"，
 * 且渲染时实时读取当前配置，故不纳入指纹（避免涂抹时反复重建）。
 * @returns {string}
 */
export function outputFingerprint() {
    const mode = elements.exportFitSelect ? elements.exportFitSelect.value : 'a4-fit';
    const parts = [`mode:${mode}`];
    for (let p = 1; p <= state.totalPages; p++) {
        const cfg = getPageConfig(p);
        const lines = Array.isArray(cfg.splitLines) ? [...cfg.splitLines].sort((a, b) => a - b).join(',') : '';
        const seals = JSON.stringify(cfg.sealRanges || []);
        const bands = JSON.stringify(cfg.sealBands || []);
        parts.push(`${p}:${lines}|${seals}|${bands}|${cfg.rotation || 0}|${cfg.outputScale || 1}`);
    }
    return parts.join(';');
}

/* ------------------------------------------------------------------ */
/* 成品页序列                                                          */
/* ------------------------------------------------------------------ */

/**
 * 按当前配置从 pageSlots 展开出完整的成品页序列（默认顺序）。
 * 每页的每个有效切片（宽度 > 1%）生成一个成品页。
 * @returns {Array<{docId:string, localPage:number, sliceIndex:number, sliceRange:[number,number]}>}
 */
export function buildOutputPages() {
    const out = [];
    for (let p = 1; p <= state.totalPages; p++) {
        const slot = state.pageSlots[p - 1];
        if (!slot) continue;
        const cfg = getPageConfig(p);
        const ranges = getSliceRanges(cfg).filter(r => (r[1] - r[0]) > 0.01);
        ranges.forEach((range, i) => {
            out.push({
                docId: slot.docId,
                localPage: slot.localPage,
                sliceIndex: i,
                sliceRange: [range[0], range[1]]
            });
        });
    }
    return out;
}

/**
 * 校验并在配置变化时重建成品页序列。
 * 打开排序面板、应用排序、导出前都应调用。
 * @returns {boolean} 是否发生了重建
 */
export function ensureOutputPages() {
    const fp = outputFingerprint();
    if (state.outputFingerprint === fp && Array.isArray(state.outputPages)) return false;

    state.outputPages = buildOutputPages();
    state.outputFingerprint = fp;
    return true;
}

/**
 * 用面板里的工作副本覆盖成品页序列，并刷新指纹。
 * @param {Array} pages 成品页数组
 */
export function applyOutputPages(pages) {
    state.outputPages = pages.map(p => ({
        docId: p.docId,
        localPage: p.localPage,
        sliceIndex: p.sliceIndex,
        sliceRange: [p.sliceRange[0], p.sliceRange[1]]
    }));
    state.outputFingerprint = outputFingerprint();
}

/* ------------------------------------------------------------------ */
/* 成品页缩略图                                                        */
/* ------------------------------------------------------------------ */

/**
 * 渲染单个成品页的缩略图：显示它在成品 A4 上的最终效果
 * （旋转 + 密封带裁切 + 分割切片 + 擦除 + 留白摆放），与导出结果一致。
 * @param {Object} page 成品页 { docId, localPage, sliceIndex, sliceRange }
 * @returns {Promise<HTMLCanvasElement|null>}
 */
export async function renderOutputThumb(page) {
    // 通过 (docId, localPage) 反查该页当前的全局页码，拿到最新配置
    const globalPage = state.pageSlots.findIndex(
        s => s.docId === page.docId && s.localPage === page.localPage
    ) + 1;
    if (!globalPage) return null;

    const cfg = getPageConfig(globalPage);
    const source = getPageSource(globalPage);
    if (!source) return null;

    const size = await getPageSize(source);
    if (!size || !(size.w > 0)) return null;
    const scale = Math.min(2, THUMB_WIDTH / size.w);
    const raster = await getPageRaster(source, scale, false);
    if (!raster) return null;

    const work = rotateCanvas(raster.canvas, cfg.rotation || 0);

    // 取当前切片区间（优先用保存的 range，保证排序面板里看到的与导出一致）
    const ranges = getSliceRanges(cfg).filter(r => (r[1] - r[0]) > 0.01);
    const range = ranges[page.sliceIndex] || page.sliceRange;
    if (!range) return null;

    const [vStart, vEnd] = getVerticalRange(cfg);
    const vRatio = Math.max(0.0001, vEnd - vStart);
    const sx = work.width * range[0];
    const sw = work.width * (range[1] - range[0]);
    const sy = work.height * vStart;
    const sh = work.height * vRatio;
    if (sw <= 0 || sh <= 0) return null;

    const mode = elements.exportFitSelect ? elements.exportFitSelect.value : 'a4-fit';
    const placement = computePlacement(mode, sw / sh, cfg.outputScale || 1);

    const canvas = document.createElement('canvas');
    canvas.width = THUMB_WIDTH;
    canvas.height = Math.round(THUMB_WIDTH / ASPECT);
    const ctx = canvas.getContext('2d');

    // 纸张底色
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const ppm = canvas.width / placement.pageWidth; // 毫米 -> 缩略图像素
    const dx = placement.drawX * ppm;
    const dy = placement.drawY * ppm;
    const dw = placement.drawW * ppm;
    const dh = placement.drawH * ppm;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, canvas.width, canvas.height);
    ctx.clip();

    // 主内容（切割区间）
    ctx.drawImage(work, sx, sy, sw, sh, dx, dy, dw, dh);

    // 框选擦除：白色覆盖已应用的遮盖区域
    const masks = (cfg.masks || []).filter(m => m.applied);
    if (masks.length) {
        ctx.fillStyle = '#ffffff';
        for (const m of masks) {
            const mx = m.x * work.width;
            const my = m.y * work.height;
            const mw = m.w * work.width;
            const mh = m.h * work.height;
            const ix0 = Math.max(mx, sx);
            const ix1 = Math.min(mx + mw, sx + sw);
            const iy0 = Math.max(my, sy);
            const iy1 = Math.min(my + mh, sy + sh);
            if (ix1 <= ix0 || iy1 <= iy0) continue;
            const tx = dx + (ix0 - sx) / sw * dw;
            const ty = dy + (iy0 - sy) / sh * dh;
            const tw = (ix1 - ix0) / sw * dw;
            const th = (iy1 - iy0) / sh * dh;
            ctx.fillRect(tx, ty, tw, th);
        }
    }

    // 涂抹擦除：叠加白色笔迹层
    const appliedStrokes = (cfg.strokes || []).filter(s => s.applied);
    if (appliedStrokes.length) {
        const eraseOverlay = buildEraseOverlay(appliedStrokes, work.width, work.height, { fillStyle: '#ffffff' });
        if (eraseOverlay) ctx.drawImage(eraseOverlay, sx, sy, sw, sh, dx, dy, dw, dh);
    }
    ctx.restore();

    // 纸张边框，便于看清 A4 边界
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, canvas.width - 1, canvas.height - 1);

    return canvas;
}
