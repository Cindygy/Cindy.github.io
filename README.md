# Cindy 个人网站

基于 React + Vite 的个人作品集站点，视觉风格为 High-Fidelity Claymorphism。

**线上地址（当前仓库名）：** https://cindygy.github.io/Cindy.github.io/

若要将站点绑定到根域名 **https://cindygy.github.io/**，请把 GitHub 仓库改名为 `Cindygy.github.io`（见下方说明）。

## 本地开发

```bash
npm install
npm run dev
```

PowerShell 若无法执行 `npm`，请使用：

```bash
npm.cmd install
npm.cmd run dev
```

## 构建并更新 GitHub Pages（`docs` 目录）

```bash
npm run build:pages
```

构建产物输出到仓库根目录的 `docs/`，供 GitHub Pages「Deploy from branch → `/docs`」使用。

```bash
git add .
git commit -m "chore: rebuild docs for GitHub Pages"
git push origin main
```

## GitHub Pages 配置说明

仓库：`Cindygy/Cindy.github.io`

1. 打开 **Settings → Pages**
2. **Build and deployment → Source**：选择 **Deploy from a branch**
3. **Branch**：`main`（或你的默认分支）
4. **Folder**：`/docs`
5. 点击 **Save**

发布后访问（当前仓库 `Cindy.github.io`）：https://cindygy.github.io/Cindy.github.io/

### 为什么 https://cindygy.github.io/ 会 404？

GitHub **用户主页**要求：仓库名必须等于 **`<你的用户名>.github.io`**。

| 你的用户名 | 用户主页仓库名 | 访问地址 |
|-----------|-------------|---------|
| `Cindygy` | `Cindygy.github.io` | https://cindygy.github.io/ |
| 任意名 | `Cindy.github.io` | https://cindygy.github.io/Cindy.github.io/（项目页） |

当前仓库名为 `Cindy.github.io`，因此只能作为**项目页**发布，根路径 `cindygy.github.io` 没有站点，会显示 404。

**若要用根域名：**

1. GitHub 仓库 → **Settings → General → Repository name** → 改为 `Cindygy.github.io`
2. 本地更新远程（若改名后 URL 变化）并重新构建根路径版本：

```powershell
$env:VITE_BASE_PATH="/"
npm.cmd run build
node scripts/postbuild-pages.mjs
git add docs
git commit -m "chore: rebuild for user site root"
git push origin main
```

3. Pages 仍为 **main** + **/docs**

### 说明

- `docs/` 内为静态构建结果，根目录保留 React 源码
- `public/.nojekyll` 会复制到 `docs/`，避免 Jekyll 处理 `_` 开头的资源路径
- `docs/404.html` 与 `index.html` 相同，用于支持 React Router 子路径刷新

## 技术栈

- React 18
- Vite 5
- React Router 6
