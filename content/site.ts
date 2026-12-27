/**
 * 全站文案。改字只改这个文件，页面代码不用碰。
 *
 * 每处都是 { zh: "中文", en: "English" }，两种语言都要填。
 */

import type { Bilingual, BilingualOf } from "../lib/i18n";

/** 大标题里被下划线强调的片段，mark 为 true 的会画一条粗下划线 */
export type Segment = { t: string; mark?: boolean };

/** 首页主力商品卡片结构 */
export type ProductItem = {
  slug: string;
  title: string;
  summary: string;
  highlight: string;
  cover: string;
  url: string;
  price: string;
  priceCurrency: string;
  meta1Label: string;
  meta1Value: string;
  meta2Label: string;
  meta2Value: string;
};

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
  viewProduct: { zh: "前往选购", en: "View product" } satisfies Bilingual,
  viewAllProducts: { zh: "查看全部商品", en: "Browse full catalog" } satisfies Bilingual,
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

  products: {
    title: { zh: "主力商品", en: "Flagship catalog" } satisfies Bilingual,
    lead: {
      zh: "围绕高价值 AI 生产力环境精选三大核心供给——官方正价订阅与纯净家宽网络协同，全程稳定交付。",
      en: "Three core building blocks for high-trust AI workflows—official-channel subscriptions paired with clean static residential networking.",
    } satisfies Bilingual,
    items: {
      zh: [
        {
          slug: "gpt-plus-direct",
          title: "ChatGPT Plus · 官方正价直充",
          summary:
            "直充本人自有账号，全程不改密码、不拼车共享。完整保留历史对话与自定义工作流，附带官方正规订阅账单，适配长周期学术写作与 Codex 工程开发。",
          highlight: "一卡一付 · 同步官方售后",
          cover: "/products/gpt-plus-direct.jpg",
          url: "https://www.16688.com.cn/goods/G82116916",
          price: "125.08",
          priceCurrency: "CNY",
          meta1Label: "交付方式",
          meta1Value: "7×24h 自动发卡",
          meta2Label: "服务保障",
          meta2Value: "30 天完整订阅质保",
        },
        {
          slug: "gemini-pro-ios",
          title: "Gemini Pro · iOS 官方独享直充",
          summary:
            "走苹果官方正价订阅通道直充本人谷歌账号，非黑卡、非低权重成品号。稳定解锁长上下文、多模态分析与 Deep Research，兼顾科研检索与日常效率。",
          highlight: "苹果正价通道 · 稳定不掉订阅",
          cover: "/products/gemini-pro-ios.jpg",
          url: "https://www.16688.com.cn/goods/G69445694",
          price: "107.50",
          priceCurrency: "CNY",
          meta1Label: "交付方式",
          meta1Value: "正价直充本人账号",
          meta2Label: "服务保障",
          meta2Value: "30 天完整订阅质保",
        },
        {
          slug: "residential-ip",
          title: "静态住宅 IP · 双 ISP 包专线旗舰版",
          summary:
            "对标海外 ¥169 顶级真家宽纯净度，一人一 IP 独享 30 天极净本土双 ISP 住宅出口，¥89 档自带高速优化专线一键导入即用；另提供 ¥59 纯 IP 专业版适配指纹浏览器与链式代理老手。",
          highlight: "真双 ISP 家宽 · 含专线一键即用",
          cover: "/products/residential-ip.jpg",
          url: "https://www.16688.com.cn/goods/G67600937",
          price: "89.00",
          priceCurrency: "CNY",
          meta1Label: "可选档位",
          meta1Value: "¥89 包专线 / ¥59 纯 IP",
          meta2Label: "适用场景",
          meta2Value: "Claude / AI 主力号抗风控",
        },
      ],
      en: [
        {
          slug: "gpt-plus-direct",
          title: "ChatGPT Plus · Official Direct Top-Up",
          summary:
            "Applied directly to your personal account with no password changes and no shared seats. Preserves your full conversation history and Codex workspace with official billing receipts.",
          highlight: "1-to-1 official billing",
          cover: "/products/gpt-plus-direct.jpg",
          url: "https://www.16688.com.cn/goods/G82116916",
          price: "125.08",
          priceCurrency: "CNY",
          meta1Label: "Delivery",
          meta1Value: "24/7 Automated",
          meta2Label: "Warranty",
          meta2Value: "30-Day Full Coverage",
        },
        {
          slug: "gemini-pro-ios",
          title: "Gemini Pro · Official iOS Top-Up",
          summary:
            "Provisioned through official Apple iOS billing directly onto your own Google account—never throwaway credentials. Unlocks long-context reasoning, multimodal analysis, and Deep Research.",
          highlight: "Official iOS subscription",
          cover: "/products/gemini-pro-ios.jpg",
          url: "https://www.16688.com.cn/goods/G69445694",
          price: "107.50",
          priceCurrency: "CNY",
          meta1Label: "Delivery",
          meta1Value: "Direct to Your Account",
          meta2Label: "Warranty",
          meta2Value: "30-Day Full Coverage",
        },
        {
          slug: "residential-ip",
          title: "Dual-ISP Static Residential IP · Flagship Line",
          summary:
            "Benchmarked against ¥169 native home-broadband cleanliness with an exclusive 30-day dual-ISP residential exit. Flagship ¥89 tier includes an optimized transit line for one-click import; ¥59 raw IP tier available for fingerprint browsers.",
          highlight: "Native Dual-ISP · Pre-routed line",
          cover: "/products/residential-ip.jpg",
          url: "https://www.16688.com.cn/goods/G67600937",
          price: "89.00",
          priceCurrency: "CNY",
          meta1Label: "Tiers",
          meta1Value: "¥89 Pre-Routed / ¥59 Raw IP",
          meta2Label: "Ideal For",
          meta2Value: "Claude & High-Trust AI",
        },
      ],
    } satisfies BilingualOf<ProductItem[]>,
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

/**
 * 流量监控与搜索引擎站长验证配置（均支持在 GitHub Actions Variables 中同名覆盖，留空则不注入脚本）。
 *
 * - umamiWebsiteId / umamiScriptUrl: Umami 云端（默认 https://cloud.umami.is/script.js）或自建 ECS 统计脚本
 * - clarityProjectId: Microsoft Clarity 项目 ID（永久免费热力图 + 录屏）
 * - cloudflareBeaconToken: Cloudflare Web Analytics Token（可选，无 Cookie）
 * - googleSiteVerification: Google Search Console HTML meta 验证码（content 值）
 * - bingSiteVerification: Bing Webmaster Tools msvalidate.01 验证码（content 值）
 */
export const analytics = {
  umamiWebsiteId: "",
  umamiScriptUrl: "https://cloud.umami.is/script.js",
  clarityProjectId: "zy08w94tgm",
  ga4MeasurementId: "",
  cloudflareBeaconToken: "",
  googleSiteVerification: "CrodkKr9ulCTMijf9tPDCs_aywSMeB2KlYOS9T-_958",
  bingSiteVerification: "",
};

