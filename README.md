# Cindy 个人网站

基于 React + Vite 的个人作品集站点，视觉风格为 High-Fidelity Claymorphism。

**线上地址（GitHub Pages）：** https://cindygy.github.io/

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

发布后访问：https://cindygy.github.io/（首次部署可能需要几分钟）

### 说明

- `docs/` 内为静态构建结果，根目录保留 React 源码
- `public/.nojekyll` 会复制到 `docs/`，避免 Jekyll 处理 `_` 开头的资源路径
- `docs/404.html` 与 `index.html` 相同，用于支持 React Router 子路径刷新

## 技术栈

- React 18
- Vite 5
- React Router 6
