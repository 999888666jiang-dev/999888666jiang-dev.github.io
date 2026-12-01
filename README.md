# 个人网站（姜睿 · AI 应用开发 / Agent 工作流）

纯静态单页：滚动叙事 + React 岛屿（GooeyNav / Lanyard / CircularGallery / ReflectiveCard）。部署于 GitHub Pages，绑定自定义域名。

- 线上地址：**https://yunyanfpv.cn/**
- 状态：**已上线**；按用户要求保持 `noindex,nofollow`（收据/索引均关闭），未公开分享。
- 约束：**0 外部请求**（字体自托管，无第三方 CDN/Google Fonts）；`noindex` 保留到用户明确“确认发布”。

## 安装

要求 Node 24（本机实测 v24.16.0 / npm 11.13.0）。

```powershell
cd E:\个人网站面试版
npm ci
```

npm 缓存已重定向到项目内 `.npm-cache/`（不写 C 盘缓存目录）。

## 运行

```powershell
npm run dev        # 开发预览，默认 http://127.0.0.1:5173/
```

## 构建 / 预览

```powershell
npm run build      # 生产构建，产物在 dist/
npm run preview    # 预览 dist 构建，默认 http://127.0.0.1:5174/
```

- 构建必须成功，且 `dist/` 内无 4K 原片、无 Windows 绝对路径。
- 404：`public/404.html`（title「页面不存在 · 姜睿」，三条站内链接，`noindex`，无外部请求）。

## 访问地址

- 线上：**https://yunyanfpv.cn/**（GitHub Pages + 自定义域名，Actions 自动部署）
- 本地开发：http://127.0.0.1:5173/
- 本地构建预览：http://127.0.0.1:5174/

## 技术栈

Vite 8 + 原生 DOM/CSS/JS（主叙事）+ React 19（四个按需加载岛屿）+ three（Lanyard，动态 chunk）+ GSAP（intro）。字体为自托管 `public/fonts/Inter-*.woff2`（OFL 1.1）。

## 验收与证据

- 验收记录：`docs/verification.md`（每轮真实命令/输出/截图/URL；本轮含五视口、CLS、FPS、AA、四关闭路径、Tab、reduced/no-JS、首屏视频预算、0 外部/0 报错、noindex）。
- 设计规格：`docs/DESIGN.md`（token/字号/间距/层级/组件/迭代）。
- 截图证据：`docs/verification/*`。

## 目录

```text
index.html / package.json / vite.config.js
src/content/site-content.js     # 单一内容源
src/styles/site.css / src/main.js / src/scroll/narrative.js
src/islands/{gooey-nav,lanyard,circular-gallery,reflective-card}*
docs/{DESIGN.md,verification.md,conventions.md,spec-v1.md,plan-v1.md,decisions/,content-swap.md,resume-mapping.md}
public/{favicon.svg,robots.txt,404.html,media/,fonts/}
.github/workflows/deploy.yml
```
