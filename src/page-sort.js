/**
 * 导出前手动排序面板（成品页级别）
 *
 * 排序单位是「成品页」：一个源页经分割线切开后，每一栏都是一张独立的 A4 成品页，
 * 在面板里各自显示为一张卡片，可拖动 / 上下移 / 删除 / 重排。
 * 缩略图显示该成品页在 A4 上的最终效果（旋转 + 密封裁切 + 擦除 + 留白），
 * 与导出结果一致。
 *
 * 面板内是成品页序列的工作副本，点「应用顺序」后才写回 state.outputPages；
 * 点「取消」或关闭则放弃本次改动。
 *
 * 若分割线 / 密封线 / 旋转等配置在面板打开后发生变化，成品页会错位，
 * 因此每次打开面板都先 ensureOutputPages() 校验指纹并按需重建。
 */
import { state } from './state.js';
import { elements } from './dom.js';
import { showToast } from './toast.js';
import {
    ensureOutputPages, buildOutputPages, applyOutputPages, renderOutputThumb
} from './output-pages.js';

/** 面板内的工作副本：成品页数组 [{ docId, localPage, sliceIndex, sliceRange }] */
let working = [];

/** 正在被拖拽的条目下标 */
let dragIndex = -1;

/**
 * 打开排序面板
 */
export function openSortPanel() {
    if (!state.totalPages) {
        showToast('请先导入文件', 'info');
        return;
    }
    // 配置变化时重建成品页序列，避免 sliceIndex 与当前切割结果错位
    const rebuilt = ensureOutputPages();
    working = state.outputPages.map(p => ({
        docId: p.docId,
        localPage: p.localPage,
        sliceIndex: p.sliceIndex,
        sliceRange: [p.sliceRange[0], p.sliceRange[1]]
    }));
    renderSortPanel();
    elements.sortPanel.hidden = false;
    requestAnimationFrame(() => elements.sortPanel.classList.add('open'));
    document.body.classList.add('modal-open');
    if (rebuilt) showToast('切割设置已变化，成品页列表已更新', 'info');
}

/**
 * 关闭排序面板（放弃改动）
 */
export function closeSortPanel() {
    elements.sortPanel.classList.remove('open');
    document.body.classList.remove('modal-open');
    setTimeout(() => { elements.sortPanel.hidden = true; }, 200);
}

/**
 * 应用排序：把工作副本写回成品页序列
 */
export async function applySort() {
    const before = state.outputPages.length;
    const changed = !sameOrder(state.outputPages, working) || before !== working.length;
    const removedCount = before - working.length;

    applyOutputPages(working);
    closeSortPanel();

    let msg;
    if (removedCount > 0) {
        msg = `已删除 ${removedCount} 张成品页${working.length ? '并更新顺序' : ''}`;
    } else {
        msg = changed ? '成品页顺序已更新' : '顺序没有变化';
    }
    showToast(msg, changed ? 'success' : 'info');
}

/**
 * 恢复默认顺序：按文件导入先后 + 页序 + 栏序重排当前成品页（不找回已删除的）
 */
export function resetSort() {
    const order = new Map();
    state.documents.forEach((d, i) => order.set(d.id, i));
    working.sort((a, b) => {
        const oa = order.has(a.docId) ? order.get(a.docId) : 999;
        const ob = order.has(b.docId) ? order.get(b.docId) : 999;
        if (oa !== ob) return oa - ob;
        if (a.localPage !== b.localPage) return a.localPage - b.localPage;
        return a.sliceIndex - b.sliceIndex;
    });
    renderSortPanel();
    showToast('已恢复默认顺序（应用后生效）', 'info');
}

/**
 * 恢复默认文件：按当前切割配置重建全部成品页，找回被手动删除的成品页。
 * 从当前会话已加载的文档数据重建——不读取磁盘源文件、不需要重新导入。
 */
export function resetFiles() {
    working = buildOutputPages();
    renderSortPanel();
    showToast('已找回全部成品页（应用后生效）', 'info');
}

/**
 * 渲染排序面板内容
 */
async function renderSortPanel() {
    const list = elements.sortPanelList;
    if (!list) return;

    if (elements.sortPanelCount) {
        elements.sortPanelCount.textContent = `${working.length} 张`;
    }

    list.innerHTML = '';

    const slots = [];
    working.forEach((page, index) => {
        const li = document.createElement('li');
        li.className = 'sort-item';
        li.draggable = true;
        li.dataset.index = index;

        const order = document.createElement('span');
        order.className = 'sort-order';
        order.textContent = index + 1;

        const thumbBox = document.createElement('span');
        thumbBox.className = 'sort-thumb sort-thumb-a4';

        const info = document.createElement('span');
        info.className = 'sort-info';

        const doc = state.documents.find(d => d.id === page.docId);
        const name = document.createElement('span');
        name.className = 'sort-name';
        name.textContent = doc ? doc.name : '未知文件';

        const sub = document.createElement('span');
        sub.className = 'sort-sub';
        sub.textContent = `第 ${page.localPage} 页 · 第 ${page.sliceIndex + 1} 栏`;

        info.append(name, sub);

        const ops = document.createElement('span');
        ops.className = 'sort-ops';

        // 删除本张成品页（置于上移/下移左侧）
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'sort-op sort-op-danger';
        del.title = working.length > 1 ? '删除此成品页（应用后生效）' : '至少需要保留一张';
        del.setAttribute('aria-label', '删除此成品页');
        del.innerHTML = '<span class="material-icons">delete_outline</span>';
        del.disabled = working.length <= 1;
        del.addEventListener('click', (e) => {
            e.stopPropagation();
            removeItem(index);
        });

        const up = document.createElement('button');
        up.type = 'button';
        up.className = 'sort-op';
        up.title = '上移';
        up.setAttribute('aria-label', '上移');
        up.innerHTML = '<span class="material-icons">arrow_upward</span>';
        up.disabled = index === 0;
        up.addEventListener('click', () => moveItem(index, index - 1));

        const down = document.createElement('button');
        down.type = 'button';
        down.className = 'sort-op';
        down.title = '下移';
        down.setAttribute('aria-label', '下移');
        down.innerHTML = '<span class="material-icons">arrow_downward</span>';
        down.disabled = index === working.length - 1;
        down.addEventListener('click', () => moveItem(index, index + 1));

        ops.append(del, up, down);

        li.append(order, thumbBox, info, ops);

        // 拖拽排序
        li.addEventListener('dragstart', (e) => {
            dragIndex = index;
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', String(index));
            li.classList.add('dragging');
        });
        li.addEventListener('dragend', () => {
            dragIndex = -1;
            li.classList.remove('dragging');
            list.querySelectorAll('.sort-item').forEach(el => el.classList.remove('drop-before', 'drop-after'));
        });
        li.addEventListener('dragover', (e) => {
            if (dragIndex < 0 || dragIndex === index) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            const rect = li.getBoundingClientRect();
            const before = e.clientY < rect.top + rect.height / 2;
            li.classList.toggle('drop-before', before);
            li.classList.toggle('drop-after', !before);
        });
        li.addEventListener('dragleave', () => {
            li.classList.remove('drop-before', 'drop-after');
        });
        li.addEventListener('drop', (e) => {
            e.preventDefault();
            e.stopPropagation();
            li.classList.remove('drop-before', 'drop-after');
            if (dragIndex < 0 || dragIndex === index) return;

            const rect = li.getBoundingClientRect();
            const before = e.clientY < rect.top + rect.height / 2;
            let to = before ? index : index + 1;
            if (dragIndex < to) to -= 1;

            moveItem(dragIndex, to);
            dragIndex = -1;
        });

        list.appendChild(li);
        slots.push({ page, thumbBox });
    });

    // 并行渲染成品页缩略图（A4 效果）
    await Promise.all(slots.map(async ({ page, thumbBox }) => {
        try {
            const canvas = await renderOutputThumb(page);
            if (canvas) thumbBox.appendChild(canvas);
        } catch (e) { /* 缩略图失败不影响排序 */ }
    }));
}

/**
 * 比较两个成品页序列是否同序同内容
 */
function sameOrder(a, b) {
    if (a.length !== b.length) return false;
    return a.every((p, i) => {
        const q = b[i];
        return p.docId === q.docId && p.localPage === q.localPage && p.sliceIndex === q.sliceIndex;
    });
}

/**
 * 上移 / 下移一项
 */
function moveItem(from, to) {
    if (to < 0 || to >= working.length || from === to) return;
    const [item] = working.splice(from, 1);
    working.splice(to, 0, item);
    renderSortPanel();
}

/**
 * 删除一张成品页（仅从工作副本移除，点「应用顺序」后生效）
 * 至少保留一张，避免导出 0 页。
 */
function removeItem(index) {
    if (index < 0 || index >= working.length) return;
    if (working.length <= 1) {
        showToast('至少需要保留一张成品页', 'info');
        return;
    }
    working.splice(index, 1);
    renderSortPanel();
}
