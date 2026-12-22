import type { Site, Page, Links, Socials } from "@types"

// Global
export const SITE: Site = {
  TITLE: "Zhikun Gao",
  DESCRIPTION: "高志坤的个人主页 — 项目作品集、工程实践与技术笔记。",
  AUTHOR: "Zhikun Gao",
}

// Work Page
export const WORK: Page = {
  TITLE: "经历",
  DESCRIPTION: "工作履历与主要负责方向。",
}

// Blog Page
export const BLOG: Page = {
  TITLE: "博客",
  DESCRIPTION: "关于系统工程、架构设计与 AI 研发协同的思考记录。",
}

// Projects Page
export const PROJECTS: Page = {
  TITLE: "项目",
  DESCRIPTION: "开源项目与工程实践汇总。",
}

// Search Page
export const SEARCH: Page = {
  TITLE: "搜索",
  DESCRIPTION: "按关键词检索全部文章与项目。",
}

// Links
export const LINKS: Links = [
  {
    TEXT: "首页",
    HREF: "/",
  },
  {
    TEXT: "经历",
    HREF: "/work",
  },
  {
    TEXT: "项目",
    HREF: "/projects",
  },
  {
    TEXT: "博客",
    HREF: "/blog",
  },
]

// Socials
export const SOCIALS: Socials = [
  {
    NAME: "GitHub",
    ICON: "github",
    TEXT: "Lotu527",
    HREF: "https://github.com/Lotu527",
  },
  {
    NAME: "Email",
    ICON: "email",
    TEXT: "hello@example.com（待替换）",
    HREF: "mailto:hello@example.com",
  },
]
