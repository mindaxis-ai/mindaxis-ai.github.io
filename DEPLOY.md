# MindAxis（灵枢）官网 — 单仓库双发布指南

本目录已针对 **Cloudflare Pages (`mindaxis.pages.dev`)** 与 **GitHub Pages (`mindaxis-ai.github.io`)** 双平台完成适配（内置 `.nojekyll`、`_headers`、`_redirects` 与 `canonical` 标签）。

## 推荐上线流程（一次推送，双端同步更新）

### 第 1 步：在 GitHub 建库并推送代码

1. 登录 GitHub，在 `mindaxis-ai` 组织下新建公开仓库，名称严格填写为：**`mindaxis-ai.github.io`**（不要勾选 README/License 初始化，保持空仓库）。
2. 在本机终端进入本目录并推送（本目录已初始化好 `main` 分支和初始提交）：
   - 添加远程仓库地址指向 `mindaxis-ai/mindaxis-ai.github.io`
   - 推送 `main` 分支到 `origin`

### 第 2 步：开启 GitHub Pages（获得 `https://mindaxis-ai.github.io`）

1. 打开仓库 **Settings → Pages**。
2. **Source** 选择 `Deploy from a branch`，分支选 `main`，目录选 `/ (root)`，点击 **Save**。
3. 等待约 1–2 分钟，访问 `https://mindaxis-ai.github.io` 即可生效。

### 第 3 步：关联 Cloudflare Pages（获得 `https://mindaxis.pages.dev`）

1. 登录 Cloudflare 控制台 → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择刚刚创建的 **`mindaxis-ai/mindaxis-ai.github.io`** 仓库：
   - **Project name**: `mindaxis`
   - **Production branch**: `main`
   - **Framework preset**: `None`
   - **Build command**: 留空
   - **Build output directory**: `/`
3. 点击 **Save and Deploy**，约 20 秒即可访问 `https://mindaxis.pages.dev`。

## 备选方案：30 秒拖拽先看效果

如果不想先建仓库，也可以直接在 Cloudflare 控制台选 **Pages → Direct Upload**，Project name 填 `mindaxis`，把 `mindaxis-site.zip` 拖进去即可立刻上线。
