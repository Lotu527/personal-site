---
title: "Personal Site"
summary: "基于 Astro + Tailwind CSS + Cloudflare Pages 搭建的零运维个人主页与技术博客。"
date: "2026-12-22"
draft: false
tags:
  - Astro
  - Tailwind CSS
  - Cloudflare Pages
repoUrl: "https://github.com/Lotu527/personal-site"
---

本项目是我的个人主页，核心设计目标只有三条：

1. **零服务器运维**：纯静态产物托管于 Cloudflare Pages，Git 推送即自动构建上线。
2. **Markdown 单一数据源**：项目卡片、工作经历、技术博客统一落在 `src/content/` 下，方便人机协作维护。
3. **极简轻量**：默认零多余运行时依赖，支持明暗双模与全站关键词检索。
