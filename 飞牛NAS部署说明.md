# PaperSplit 部署到飞牛 NAS（Docker）

## 方案对比：哪种方便更新？

| 方案 | 更新操作 | 需要联网构建 | 适合 |
|---|---|---|---|
| **A. 源码构建（推荐，方便更新）** | `git pull && docker compose up -d --build` | 是（拉依赖） | 想持续跟进新版本 |
| B. 预构建包（离线快） | 解压覆盖 html/ + 重新 build | 否 | 无外网 / 只想固定版本 |

你贴的 compose 用的是方案 A 的思路，但有几个问题必须修正：
1. **Node 18 版本不够**：项目用 Vite 7，要求 Node **20.19+ / 22+**，Node 18 构建会失败
2. **YAML 缩进丢失**：你贴的文本 `services:` 下级没缩进，docker compose 会解析报错
3. **`dockerfile_inline`**：部分 NAS 的 Compose 版本不支持，且不好维护

下面给你可直接用的文件。

---


## 方案 C（最省事）：构建时自动下载源码

如果 NAS 能访问 GitHub，用 `docker-compose.autodownload.yml`：把一个**空目录**配成项目，把该文件内容粘贴到 YAML 配置框，点【构建】。它会在构建时自动从 GitHub 下载最新 master 源码再编译——**不需要上传任何源码文件**。

- 更新：删掉项目/容器重新构建，或用 NAS 的"重新构建"功能，即自动拉取当时最新代码
- 下载源带 5 个 fallback（codeload / ghfast / ghproxy / gitmirror / gitclone），哪个通用哪个；全部失败会明确报错
- 端口同样是 NAS `5173` → 容器 `80`

> ⚠️ 若 NAS 访问 GitHub 不通（构建日志出现"所有下载源均失败"），改用方案 A（git 克隆源码后构建）或方案 B（离线包），不依赖构建时下载。

## 方案 A（推荐）：源码构建，一条命令更新

### 1. 准备目录

在飞牛 NAS 上（SSH 或终端）执行：

```bash
cd /vol1/1000/Docker          # 换成你的实际路径
git clone https://github.com/yaoyuandejuli/PaperSplit.git
cd PaperSplit
```

> 如果 NAS 没装 git：也可以从电脑下载仓库 zip 上传解压，但下次更新要手动覆盖，不如 git 方便。

### 2. 添加 compose 文件

在仓库根目录创建 `docker-compose.fnnas.yml`，内容如下（本文附件已提供，直接上传即可）：

```yaml
services:
  papersplit:
    build:
      context: .
      dockerfile: Dockerfile.fnnas
    image: papersplit:latest
    container_name: papersplit
    ports:
      - "5173:80"
    restart: always
```

> 端口说明：`5173:80` 表示 NAS 对外 5173 → 容器内 80。配套的 `Dockerfile.fnnas` 让容器内 nginx 监听 80（项目默认的 Dockerfile 监听 5173）。这三个文件（`docker-compose.fnnas.yml`、`Dockerfile.fnnas`、`deploy/nginx-80.conf`）已备好，直接上传即可。

### 3. 启动

```bash
docker compose -f docker-compose.fnnas.yml up -d --build
```

首次构建会拉依赖（约 1-3 分钟，取决于网络）。启动后访问：

```
http://飞牛NAS的IP:5173/
```

### 4. 以后如何更新（关键）

项目已发布新版本时，在 NAS 上只需两条命令：

```bash
cd /vol1/1000/Docker/PaperSplit
git pull
docker compose -f docker-compose.fnnas.yml up -d --build
```

`git pull` 拉最新代码，`--build` 重新构建镜像，容器自动重启用新版。**这就是你要的"方便下次更新"。**

常用命令：
```bash
docker compose -f docker-compose.fnnas.yml ps        # 状态
docker compose -f docker-compose.fnnas.yml logs -f   # 日志
docker compose -f docker-compose.fnnas.yml down      # 停止
```

### 5. 换个端口

把 compose 里的 `"5173:80"` 改成 `"8080:80"`（左边是 NAS 对外端口，右边 80 是容器内固定端口，不要动），然后重新 `up -d --build`。

---

## 方案 B：预构建包（无外网时用）

附件 `papersplit-fnnas-docker.zip` 是已构建好的静态页面，构建镜像不联网、不需要 Node。

1. 上传到 NAS 并解压，例如 `/vol1/1000/Docker/papersplit/`
2. 进入目录：`cd /vol1/1000/Docker/papersplit`
3. 启动：`docker compose up -d --build`
4. 访问 `http://飞牛NAS的IP:5173/`

更新方式：用新 zip 里的 `html/` 覆盖旧目录，再 `docker compose up -d --build`。

---

## 常见问题

**Q：NAS 上 `docker compose` 命令不存在？**
试 `docker-compose`（老版本写法），把上面命令里的 `docker compose` 换成 `docker-compose` 即可。

**Q：构建时拉依赖失败 / 很慢？**
根 `Dockerfile` 已用 `npm ci` 并跳过审计。若网络不稳，优先用方案 B（离线包）。

**Q：页面打开是旧的？**
浏览器强制刷新 Ctrl+F5；或确认 `docker compose ... up -d --build` 带 `--build` 参数（不加会用缓存旧镜像）。

**Q：容器起不来？**
`docker compose -f docker-compose.fnnas.yml logs papersplit` 看日志，常见是端口被占用。

**Q：试卷数据会留在 NAS 上吗？**
不会。PaperSplit 是纯前端应用，容器只提供静态页面，所有处理在浏览器本地完成，不上传、不保存任何试卷。
