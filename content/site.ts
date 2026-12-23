/**
 * 全站文案。改字只改这个文件，页面代码不用碰。
 *
 * 每处都是 { zh: "中文", en: "English" }，两种语言都要填。
 */

import type { Bilingual, BilingualOf } from "../lib/i18n";

/** 大标题里被下划线强调的片段，mark 为 true 的会画一条粗下划线 */
export type Segment = { t: string; mark?: boolean };

export const identity = {
  name: { zh: "克劳德大王", en: "Claude King" } satisfies Bilingual,
  /** 导航栏左上角的字号标，点它回首页 */
  brand: { zh: "克劳德大王", en: "CLAUDE KING" } satisfies Bilingual,
  shopName: { zh: "克劳德大王 · 一号馆", en: "Claude King · No. 1 Shop" } satisfies Bilingual,
  role: {
    zh: "AI 实战方法论 · Claude / ChatGPT / Gemini 官方直充一号馆",
    en: "AI Workflows & Official-Channel Shop for Claude, ChatGPT & Gemini",
  } satisfies Bilingual,
  avatar: "/avatar.png",
  shopUrl: "https://www.16688.com.cn/shop/CLAUDEKING-NO1",
  links: [
    {
      label: { zh: "克劳德大王 · 一号馆", en: "No. 1 Shop (16688)" },
      url: "https://www.16688.com.cn/shop/CLAUDEKING-NO1",
    },
    {
      label: { zh: "51CTO 实战专栏", en: "51CTO Column" },
      url: "https://blog.51cto.com/u_17736764",
    },
  ],
};

/** 导航、按钮这类零碎字眼 */
export const ui = {
  navBlog: { zh: "文章", en: "Articles" } satisfies Bilingual,
  navAbout: { zh: "关于店铺", en: "Shop" } satisfies Bilingual,
  visitShop: { zh: "前往一号馆", en: "Visit Shop" } satisfies Bilingual,
  readMore: { zh: "阅读全文", en: "Read more" } satisfies Bilingual,
  articleDetail: { zh: "文章详情", en: "Article details" } satisfies Bilingual,
  viewAll: { zh: "查看全部", en: "View all" } satisfies Bilingual,
  backTo: { zh: "返回", en: "Back to" } satisfies Bilingual,
  prev: { zh: "上一篇", en: "Previous" } satisfies Bilingual,
  next: { zh: "下一篇", en: "Next" } satisfies Bilingual,
  minutes: { zh: "分钟阅读", en: "min read" } satisfies Bilingual,
  labelDate: { zh: "日期", en: "Date" } satisfies Bilingual,
  labelCategory: { zh: "分类", en: "Category" } satisfies Bilingual,
  labelRole: { zh: "角色", en: "Role" } satisfies Bilingual,
  labelYear: { zh: "年份", en: "Year" } satisfies Bilingual,
  labelStatus: { zh: "状态", en: "Status" } satisfies Bilingual,
  labelVenue: { zh: "发布平台", en: "Published on" } satisfies Bilingual,
  labelAuthors: { zh: "作者", en: "Authors" } satisfies Bilingual,
  labelLinks: { zh: "相关入口", en: "Links" } satisfies Bilingual,
  /** 某条内容缺当前语言版本时的提示 */
  fallbackNote: {
    zh: "本文暂无中文译文，以下为英文原文。",
    en: "An English translation is not yet available. The Chinese original follows.",
  } satisfies Bilingual,
  empty: {
    zh: "暂无已发布文章。",
    en: "No articles published yet.",
  } satisfies Bilingual,
};

export const home = {
  hero: {
    /** 首页大标题，mark 的片段会带下划线 */
    title: {
      zh: [
        { t: "稳定" },
        { t: "顶尖 AI", mark: true },
        { t: "，专注" },
        { t: "实战交付", mark: true },
      ],
      en: [
        { t: "Putting " },
        { t: "frontier AI", mark: true },
        { t: " to work in " },
        { t: "real workflows", mark: true },
      ],
    } satisfies BilingualOf<Segment[]>,
    lead: {
      zh: "克劳德大王专注高校科研、学科竞赛与工程开发场景，持续拆解可复用的 Claude / ChatGPT / Gemini 协作实战，并提供长期稳定的官方正价直充与高阶独享环境服务。",
      en: "Claude King documents reproducible Claude, ChatGPT, and Gemini workflows for research, competitions, and engineering—paired with reliable official-channel access at our No. 1 Shop.",
    } satisfies Bilingual,
  },

  /** 首页深色艺术大屏：保留原有馆藏构图与动效，替换为店铺与实战主张 */
  spark: {
    title: {
      zh: "从稳定环境，到实战交付。",
      en: "Reliable access. Real-world delivery.",
    } satisfies Bilingual,
    lead: {
      zh: "官方正价直充、独享环境与可复现 AI 实践，让每一小时专注都落到真实结果。",
      en: "Official-channel AI environments and reproducible collaboration methods—built for research, competitions, and production engineering.",
    } satisfies Bilingual,
    action: { zh: "前往一号馆", en: "Visit No. 1 Shop" } satisfies Bilingual,
    /** 散落在深色大屏四周的四个关键词 */
    questions: {
      zh: ["Claude 深度协作", "官方直充质保", "竞赛与科研实战", "稳定独享环境"],
      en: [
        "Claude workflows",
        "Official top-up",
        "Research & contests",
        "Dedicated access",
      ],
    } satisfies BilingualOf<string[]>,
  },

  articles: {
    title: { zh: "精选文章", en: "Featured articles" } satisfies Bilingual,
    lead: {
      zh: "从华为杯国赛、Kaggle 竞赛到 Claude Code Skills，记录真实跑通的人机协作方法与数据复盘。",
      en: "From math modeling and Kaggle competitions to Claude Code Skills—verified human-AI collaboration methods and field notes.",
    } satisfies Bilingual,
  },

  about: {
    title: { zh: "克劳德大王 · 一号馆", en: "Claude King · No. 1 Shop" } satisfies Bilingual,
    body: {
      zh: [
        "专注 Claude、ChatGPT 与 Gemini 官方正价直充、高阶独享成品及纯净静态住宅 IP。全店 7×24 小时自动发货，标准 30 天订阅质保，配套完整实战教程与防封使用指引。",
      ],
      en: [
        "Dedicated to official-channel top-ups for Claude, ChatGPT, and Gemini, high-tier dedicated accounts, and clean static residential IPs—with 24/7 automated delivery, 30-day warranty, and full workflow guides.",
      ],
    } satisfies BilingualOf<string[]>,
  },

  articleCallout: {
    kicker: { zh: "克劳德大王 · 一号馆", en: "Claude King · No. 1 Shop" } satisfies Bilingual,
    title: {
      zh: "获取文章同款稳定 AI 协作环境",
      en: "Use the same reliable AI environment",
    } satisfies Bilingual,
    body: {
      zh: "支持 Claude、ChatGPT 与 Gemini 官方直充、高阶独享账号与纯净网络环境，7×24 小时自动发货，30 天订阅质保。",
      en: "Official-channel top-ups, dedicated accounts, and clean network setups for Claude, ChatGPT, and Gemini—24/7 automated delivery with a 30-day warranty.",
    } satisfies Bilingual,
    action: { zh: "进入一号馆", en: "Open No. 1 Shop" } satisfies Bilingual,
  },
};

export const blogPage = {
  title: { zh: "文章", en: "Articles" } satisfies Bilingual,
  lead: {
    zh: "围绕 Claude 实战协作、竞赛自动化流水线与科研工程工具，记录经过真实算例与榜单验证的方法论。",
    en: "Verified field notes on Claude workflows, competition pipelines, and AI engineering tools.",
  } satisfies Bilingual,
};

export const footer = {
  /** 页脚的链接分组，站内地址不带语言前缀 */
  columns: {
    zh: [
      {
        title: "站内导航",
        links: [
          { label: "全部文章", href: "blog" },
          { label: "关于店铺", href: "#about" },
        ],
      },
      {
        title: "说明",
        links: [{ label: "配图来源", href: "#credits" }],
      },
    ],
    en: [
      {
        title: "Explore",
        links: [
          { label: "Articles", href: "blog" },
          { label: "About the shop", href: "#about" },
        ],
      },
      {
        title: "Notes",
        links: [{ label: "Image credits", href: "#credits" }],
      },
    ],
  } satisfies BilingualOf<{ title: string; links: { label: string; href: string }[] }[]>,

  /** 配图版权说明；具体馆藏与图像来源见 public/art/CREDITS.json。 */
  credits: {
    zh: "艺术配图来自芝加哥艺术博物馆等公共领域馆藏；实战插图与实验图表均为本站原创实测产出。",
    en: "Artwork is drawn from public domain collections, including The Art Institute of Chicago. Field-note illustrations and charts are original.",
  } satisfies Bilingual,

  rights: {
    zh: "保留所有权利。",
    en: "All rights reserved.",
  } satisfies Bilingual,
};
