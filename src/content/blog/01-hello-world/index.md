---
title: "个人网站上线：Astro + Cloudflare Pages 极简架构"
summary: "记录为什么选择静态生成 + Git 驱动发布，以及如何把长期维护成本压到接近零。"
date: "2026-12-22"
draft: false
tags:
  - Astro
  - Architecture
  - Notes
---

个人网站最容易烂尾的原因，不是第一天搭不起来，而是三个月后懒得维护服务器、升级插件或登录后台编辑器。

因此这一版建站坚持三个原则：

- **内容即文件**：所有文章和项目说明都是纯 Markdown，保存在 Git 仓库里。
- **推送即上线**：代码推送到 GitHub `main` 分支后，Cloudflare Pages 自动完成构建和全球边缘分发。
- **按需扩展**：先把名片、项目展示和博客跑通，后续再视需要绑定个人域名或接入 AI 站内问答。

> 这是一篇初版占位文章，你可以直接修改或删除 `src/content/blog/01-hello-world/index.md`。
