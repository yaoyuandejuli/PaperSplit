<div align="center">

<img src="public/favicon.png" alt="PaperSplit" width="96" height="96">

# PaperSplit

**试卷本地拆分，一键适配 A4 打印**

[![在线体验](https://img.shields.io/badge/在线体验-Live%20Demo-8574d6?style=for-the-badge&logo=github&logoColor=white)](https://yaoyuandejuli.github.io/PaperSplit/)
![纯前端](https://img.shields.io/badge/纯前端-No%20Backend-0ea5e9?style=for-the-badge)
![离线可用](https://img.shields.io/badge/离线可用-Offline-8b5cf6?style=for-the-badge)
![MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)

*A privacy-first A3 to A4 PDF splitter. 100% client-side.*
文件不上传、不联网，全部在浏览器本地完成。

[简体中文](#功能) · [English](#english)

</div>

## 在线体验

打开 👉 **https://yaoyuandejuli.github.io/PaperSplit/** —— 零安装，打开即用。

![PaperSplit 界面](screenshots/preview.png)

## 功能

- **🖼️ A3 取景框**：固定 A3 横版比例，试卷图片可独立缩放 / 平移，超出部分自动裁切
- **📥 智能导入**：一次选多个 PDF / 图片，拖拽上传，自动合并为连续文档
- **🛠️ 分割工具**：一栏（默认不切）/ 两栏 / 三栏，可增加分割线、恢复默认、去除分割线；分割线可拖动微调
- **🔄 方向调整**：左转 / 右转 / 重置，±15° 滑块微调纠偏，支持应用当前页 / 所有页
- **🧽 擦除内容（可选）**：框选或涂抹擦除多余标记，可调笔刷大小，支持撤销 / 重置，导出时真实擦除
- **🔒 密封线调整（可选）**：左 / 右 / 上 / 下四方向独立开关，可拖动平移、调整宽度，应用所有页时左右自动按奇偶镜像
- **📐 输出比例调整（可选）**：50%–200% 缩放成品页，滑块实时预览，支持应用当前页 / 所有页
- **🔀 导出前顺序调整**：按切割后的每张成品 A4 单独排序、删除、找回，缩略图所见即所得
- **💾 文件导出**：标准 A4（210×297mm），400 DPI 渲染，三种留白模式（等比留白 / 拉伸填满 / 等比填满），一键导出 PDF
- **⚙️ 自动保存**：编辑配置存本机浏览器，重开自动恢复；可一键清除本文件记录
- **📱 离线 & 响应式**：资源全部本地打包，PC 与手机均可使用

## 快速开始

```bash
git clone https://github.com/yaoyuandejuli/PaperSplit.git
cd PaperSplit
npm install
npm run dev      # 源码版 http://localhost:5173
npm run build && npm run serve   # 构建版 http://localhost:8080
```

> ⚠️ 请勿直接双击根目录 `index.html`（那是源码版，浏览器无法解析裸模块标识符）。请用在线版、托管 `dist/`，或 `npm run dev`。
> 部署请勿用 `python -m http.server`（HTTP/1.0 不支持 keep-alive，会导致资源加载失败）。

**使用流程**：导入 → 分割 / 校正 / 擦除 / 密封线 → 应用当前页或所有页 → 导出前顺序调整 → 导出 PDF。

## 部署

```bash
npm run build                    # 生成 dist/
npm run serve                    # 本地静态服务（零依赖）
```

- **GitHub Pages**：`rm -rf docs && cp -r dist docs`，然后 `npm run publish:pages`
- **Docker**：根目录 `docker compose up -d --build`，访问 `http://localhost:5173/`
- **飞牛 NAS / Lucky**：使用镜像 `ghcr.1ms.run/yaoyuandejuli/papersplit:latest`，端口映射 `5173:80`，Lucky 检测新版本后可一键升级；详见 [README.docker.md](README.docker.md)

## 常见问题

**双击 `index.html` 按钮没反应？** 浏览器不允许 `file://` 加载 ES 模块，请用在线版或静态服务器托管 `dist/`。

**上传 PDF 提示无法加载？** 用 `npm run serve` 等规范服务器（不要用 `python -m http.server`）；本应用已将 PDF 解析组件内联进构建，正常服务器下不会再出现。

**需要联网 / 文件会上传吗？** 都不需要。所有处理在浏览器本地完成，资源全部随应用打包。

**支持什么格式？** PDF、JPG、PNG；导出始终为标准 A4 PDF。

**编辑内容会丢吗？** 不会，配置自动存本机 localStorage，重开同一文件恢复；可在导出区一键清除。

## 开发

原生 JavaScript（ES6 Modules）· `pdfjs-dist`（渲染）· `jspdf`（导出）· Vite。源码在 `src/`，产物在 `dist/` / `docs/` / `docker-standalone/html/`。

改动代码后需 `npm run build` 并同步三处产物。欢迎提 PR / issue。

## 协议

[MIT License](LICENSE) © PaperSplit

---

<a id="english"></a>

## English

**PaperSplit** — a privacy-first A3 → A4 exam-paper splitter that runs entirely in your browser. There is no server, no account, and no upload: every PDF and image you open is decoded, edited, and exported locally on your own device. Works offline after the first load.

[Live demo](https://yaoyuandejuli.github.io/PaperSplit/) · [Screenshots](screenshots/preview.png)

### Why PaperSplit

Printing an A3 exam sheet on A4 paper normally means either shrinking it until it is unreadable or cutting it by hand and losing columns. PaperSplit takes the original page, lets you split it into clean A4 strips, remove the sealing strip and stray marks, then exports a print-ready A4 PDF — all without sending the document anywhere. It is designed for teachers, students, and anyone who regularly prepares paper-based exams and worksheets.

### Features

- **🖼️ A3 framing canvas** — a fixed A3 landscape frame keeps every source page in true proportion. Pan and zoom imported pages freely; anything outside the frame is clipped from the final output, so what you see is what you print.
- **📥 Smart import** — select multiple PDFs and images (JPG / PNG) at once or drag and drop them. All pages are merged into one continuous document, preserving their order.
- **🛠️ Splitting tools** — choose one column (no cutting, the default), two columns, or three columns. Add extra split lines, restore the defaults, or remove split-line mode entirely. Every line can be dragged to fine-tune the split position.
- **🔄 Rotation & deskew** — rotate pages left or right, reset to 0°, or correct slight skew with a ±15° stepper and slider. Apply the current page's adjustment to just that page or to every page in the document.
- **🧽 Erase content (optional)** — remove unwanted marks with a rectangular box selection or a freehand brush. Brush size is adjustable, and undo/reset are available. Erased areas are truly painted out in the exported PDF, not just hidden on screen.
- **🔒 Sealing-strip removal (optional)** — independently toggle the left, right, top, and bottom sealing bands, drag them to reposition, and resize them. When applied to all pages, left/right bands are automatically mirrored for odd and even pages, matching duplex printing.
- **📐 Output scale (optional)** — scale the finished page from 50% to 200% with a slider and live preview, then apply to the current page or to all pages.
- **🔀 Reorder before export** — after splitting, each resulting A4 strip becomes an independent finished page. Reorder them by dragging or arrow buttons, delete pages you do not need, and restore deleted pages from the original document. Thumbnails show the final cropped/rotated/erased result, so the list matches your exported PDF exactly.
- **💾 High-quality export** — exports a standard A4 PDF (210 × 297 mm) rendered at 400 DPI. Choose from three fit modes: fit with margins (aspect ratio preserved), stretch to fill, or cover with cropping.
- **⚙️ Local auto-save** — edit settings are saved in your browser's localStorage and restored automatically when you reopen the same file. A one-click "clear record" button in the export section removes saved data for the current file.
- **📱 Offline & responsive** — all assets are bundled locally, so the app works without a network connection and adapts to both desktop and mobile screens.

### Quick start

```bash
git clone https://github.com/yaoyuandejuli/PaperSplit.git
cd PaperSplit && npm install
npm run dev      # http://localhost:5173 (source version)
npm run build && npm run serve   # http://localhost:8080 (built version)
```

> The root `index.html` is the *source* version and uses bare ES module specifiers — do not open it via `file://`. Use the live demo, serve `dist/`, or run `npm run dev`. Avoid `python -m http.server`, whose HTTP/1.0 implementation breaks keep-alive and causes asset loading failures.

**Typical workflow**: import → split / rotate / erase / remove sealing strip → apply to current or all pages → reorder finished pages → export PDF.

### Deployment

- **Static hosting**: run `npm run build` and host the `dist/` directory on any static web server.
- **GitHub Pages**: `rm -rf docs && cp -r dist docs`, then `npm run publish:pages`.
- **Docker**: `docker compose up -d --build` in the repository root, then open `http://localhost:5173/`.
- **Feiniu NAS / Lucky**: use the image `ghcr.1ms.run/yaoyuandejuli/papersplit:latest` with port mapping `5173:80`. Lucky detects new image versions and lets you upgrade with one click. See [README.docker.md](README.docker.md) for details.

### FAQ

**Buttons do nothing when I double-click `index.html`?** Browsers block ES modules over `file://`. Use the live demo, a static server serving `dist/`, or `npm run dev`.

**PDF fails to load?** Use a proper server such as `npm run serve` — not `python -m http.server`. The PDF worker is bundled into the build, so a standards-compliant server resolves loading issues.

**Does it need internet or upload my files?** No. All processing happens in your browser and every asset is bundled with the app.

**Which formats are supported?** PDF, JPG, and PNG for input; output is always a standard A4 PDF.

**Will my edits be lost?** No. Settings are stored in localStorage keyed by file and restored when you reopen the same file. Use the clear-record button in the export section to remove them.

### Development

Built with vanilla JavaScript (ES6 modules), `pdfjs-dist` for rendering, `jspdf` for export, and Vite for bundling. Source lives in `src/`; build outputs are kept in `dist/`, `docs/`, and `docker-standalone/html/`. After changing code, run `npm run build` and sync all three output directories. Issues and PRs are welcome.

Licensed under [MIT](LICENSE).
