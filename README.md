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

- **A3 取景框**：固定 A3 横版比例，试卷图片可独立缩放 / 平移，超出部分自动裁切
- **智能导入**：一次选多个 PDF / 图片，拖拽上传，合并为连续文档
- **分栏分割**：一栏（默认不切）/ 两栏 / 三栏，可增减分割线，拖动微调
- **方向校正**：左右旋转 + ±15° 滑块微调，支持应用当前页 / 所有页
- **密封线处理**：左 / 右 / 上 / 下四方向独立开关，可拖动平移、调整宽度
- **擦除内容**：框选或涂抹擦除多余标记，导出时真实擦除
- **输出比例**：放大 / 缩小 / 重置，实时预览成品效果
- **成品页排序**：导出前按切割后的每张 A4 单独排序、删除，缩略图所见即所得
- **高清导出**：标准 A4（210×297mm），400 DPI 渲染，三种留白模式
- **自动保存**：编辑配置存本机浏览器，重开自动恢复
- **离线 & 响应式**：资源全部本地打包，PC 与手机均可使用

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

**使用流程**：导入 → 分栏 / 校正 / 擦除 → 应用当前页或所有页 → 导出前排序 → 导出 PDF。

## 部署

```bash
npm run build                    # 生成 dist/
npm run serve                    # 本地静态服务（零依赖）
```

- **GitHub Pages**：`rm -rf docs && cp -r dist docs`，然后 `npm run publish:pages`
- **Docker**：根目录 `docker compose up -d --build`，访问 `http://localhost:5173/`；或拉取镜像 `ghcr.io/yaoyuandejuli/papersplit:latest`
- 更多细节见 [README.docker.md](README.docker.md)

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

**PaperSplit** — a privacy-first A3 → A4 exam-paper splitter. Everything runs in your browser: no upload, works offline.

[Live demo](https://yaoyuandejuli.github.io/PaperSplit/) · [Screenshots](screenshots/preview.png)

**Features** — A3 fixed frame with zoom/pan · multi-file PDF/image import · 1/2/3-column splitting with draggable lines · rotation with ±15° fine-tune · four-direction seal-strip removal · box/brush erase · output zoom · **finished-page reordering before export** · 400 DPI standard A4 export · local auto-save · responsive desktop & mobile.

**Quick start**

```bash
git clone https://github.com/yaoyuandejuli/PaperSplit.git
cd PaperSplit && npm install
npm run dev      # http://localhost:5173
npm run build && npm run serve   # http://localhost:8080
```

> The root `index.html` is the *source* version (bare module specifiers) — don't open it via `file://`. Use the live demo, serve `dist/`, or run `npm run dev`. Avoid `python -m http.server`.

Licensed under [MIT](LICENSE).
