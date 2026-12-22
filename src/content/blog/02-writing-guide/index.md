---
title: "内容维护与发布速查（占位稿）"
summary: "新增博客文章、更新项目卡片和修改个人信息的 3 个常用路径速查。"
date: "2026-12-21"
draft: false
tags:
  - Guide
  - Markdown
---

常用编辑位置速查：

1. **站点标题、导航与社交链接**：编辑 `src/consts.ts`
2. **首页自我介绍与标语**：编辑 `src/pages/index.astro`
3. **新增一篇博客**：在 `src/content/blog/<slug>/index.md` 新建文件，填好 `title`、`summary`、`date`、`tags` 即可
4. **新增一个项目**：在 `src/content/projects/<slug>/index.md` 新建文件，支持配置 `repoUrl` 和 `demoUrl`

本地预览命令：

```bash
npm run dev
```

确认无误后推送到 `main` 分支即自动上线。
