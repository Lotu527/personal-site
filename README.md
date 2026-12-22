# Personal Site

基于 [Astro Sphere](https://github.com/markhorn-dev/astro-sphere) 定制的个人主页与技术博客（Astro + Tailwind CSS + Cloudflare Pages）。

## 本地开发

```bash
npm install
npm run dev      # 本地预览 http://localhost:4321
npm run build    # 类型检查 + 生产构建（输出到 dist/）
npm run preview  # 本地预览生产构建产物
```

## 常用修改位置

| 想改什么 | 文件路径 |
| --- | --- |
| 站点名称、导航栏、GitHub/邮箱链接 | `src/consts.ts` |
| 首页大标题、一句话定位、关于我 | `src/pages/index.astro` |
| 项目展示卡片 | `src/content/projects/<name>/index.md` |
| 博客文章 | `src/content/blog/<slug>/index.md` |
| 工作经历 | `src/content/work/<name>.md` |
| 站点域名（绑自定义域名后修改） | `astro.config.mjs` 中的 `site` |

## Cloudflare Pages 上线步骤（仅需首次配置 1 次）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 授权并选择 GitHub 仓库 `Lotu527/personal-site`。
3. 构建参数按如下填写并点击 **Save and Deploy**：
   - **Production branch**: `main`
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

部署完成后会自动分配 `https://personal-site.pages.dev`（或同前缀可用域名），后续每次向 `main` 推送代码都会自动构建上线。
