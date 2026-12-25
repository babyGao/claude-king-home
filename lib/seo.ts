/**
 * 技术 SEO 工具：双语 hreflang 与符合 Google Search Central 规范的 JSON-LD 结构化数据。
 *
 * 参考规范：
 * - Localized versions (hreflang + x-default):
 *   https://developers.google.com/search/docs/specialty/international/localized-versions
 * - Article / TechArticle:
 *   https://developers.google.com/search/docs/appearance/structured-data/article
 * - Product Snippet:
 *   https://developers.google.com/search/docs/appearance/structured-data/product-snippet
 * - BreadcrumbList:
 *   https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
 */

import { DEFAULT_LOCALE, HTML_LANG, LOCALES, localePath, type Locale } from "./i18n";
import type { Entry } from "./content";
import { blogPage, home, identity } from "../content/site";

/** 生成包含 zh-CN、en 与 x-default 的双语 alternates.languages 映射 */
export function buildLanguageAlternates(path = ""): Record<string, string> {
  const map: Record<string, string> = {};
  for (const locale of LOCALES) {
    map[HTML_LANG[locale]] = localePath(locale, path);
  }
  map["x-default"] = localePath(DEFAULT_LOCALE, path);
  return map;
}

/** 安全序列化 JSON-LD，转义 `<` 防止闭合 script 标签 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function absUrl(origin: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const cleanOrigin = origin.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanOrigin}${cleanPath}`;
}

/** 首页 JSON-LD：Organization + WebSite + 主力商品 ItemList(Product) */
export function buildHomeJsonLd(origin: string, lang: Locale): Record<string, unknown> {
  const pageUrl = absUrl(origin, localePath(lang));
  const orgId = `${absUrl(origin, "/")}#organization`;
  const products = home.products.items[lang];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: identity.name[lang],
        alternateName: identity.shopName[lang],
        url: pageUrl,
        logo: absUrl(origin, identity.avatar),
        sameAs: identity.links.map((item) => item.url),
      },
      {
        "@type": "WebSite",
        "@id": `${pageUrl}#website`,
        url: pageUrl,
        name: `${identity.name[lang]} · ${identity.role[lang]}`,
        description: home.hero.lead[lang],
        inLanguage: HTML_LANG[lang],
        publisher: { "@id": orgId },
      },
      {
        "@type": "ItemList",
        name: home.products.title[lang],
        description: home.products.lead[lang],
        itemListElement: products.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Product",
            name: item.title,
            description: item.summary,
            image: absUrl(origin, item.cover),
            url: item.url,
            brand: {
              "@type": "Brand",
              name: identity.shopName[lang],
            },
            offers: {
              "@type": "Offer",
              url: item.url,
              price: item.price,
              priceCurrency: item.priceCurrency,
              priceValidUntil: "2027-12-31",
              availability: "https://schema.org/InStock",
              shippingDetails: {
                "@type": "OfferShippingDetails",
                shippingRate: {
                  "@type": "MonetaryAmount",
                  value: "0",
                  currency: item.priceCurrency,
                },
                shippingDestination: {
                  "@type": "DefinedRegion",
                  addressCountry: "CN",
                },
                deliveryTime: {
                  "@type": "ShippingDeliveryTime",
                  handlingTime: {
                    "@type": "QuantitativeValue",
                    minValue: 0,
                    maxValue: 0,
                    unitCode: "DAY",
                  },
                  transitTime: {
                    "@type": "QuantitativeValue",
                    minValue: 0,
                    maxValue: 0,
                    unitCode: "DAY",
                  },
                },
              },
              hasMerchantReturnPolicy: {
                "@type": "MerchantReturnPolicy",
                applicableCountry: "CN",
                returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
                merchantReturnDays: 30,
                returnMethod: "https://schema.org/ReturnByMail",
                returnFees: "https://schema.org/FreeReturn",
              },
            },
          },
        })),
      },
    ],
  };
}

/** 文章列表页 JSON-LD：CollectionPage + BreadcrumbList */
export function buildBlogIndexJsonLd(origin: string, lang: Locale): Record<string, unknown> {
  const homeUrl = absUrl(origin, localePath(lang));
  const blogUrl = absUrl(origin, localePath(lang, "blog"));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: blogPage.title[lang],
        description: blogPage.lead[lang],
        url: blogUrl,
        inLanguage: HTML_LANG[lang],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: identity.brand[lang],
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: blogPage.title[lang],
            item: blogUrl,
          },
        ],
      },
    ],
  };
}

/** 文章详情页 JSON-LD：TechArticle + BreadcrumbList */
export function buildArticleJsonLd(
  origin: string,
  lang: Locale,
  entry: Entry,
): Record<string, unknown> {
  const homeUrl = absUrl(origin, localePath(lang));
  const blogUrl = absUrl(origin, localePath(lang, "blog"));
  const articleUrl = absUrl(origin, localePath(lang, `blog/${entry.slug}`));
  const imageUrl = absUrl(origin, entry.cover || "/og.png");

  const authors = entry.authors.length
    ? entry.authors.map((name) => ({ "@type": "Person", name }))
    : [
        {
          "@type": "Organization",
          name: identity.name[lang],
          url: homeUrl,
        },
      ];

  const articleNode: Record<string, unknown> = {
    "@type": "TechArticle",
    headline: entry.title,
    description: entry.summary,
    image: [imageUrl],
    inLanguage: HTML_LANG[lang],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: authors,
    publisher: {
      "@type": "Organization",
      name: identity.name[lang],
      url: homeUrl,
      logo: {
        "@type": "ImageObject",
        url: absUrl(origin, identity.avatar),
      },
    },
  };

  if (entry.date) {
    articleNode.datePublished = entry.date;
    articleNode.dateModified = entry.date;
  }
  if (entry.category) {
    articleNode.articleSection = entry.category;
  }
  if (entry.tags.length) {
    articleNode.keywords = entry.tags.join(", ");
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      articleNode,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: identity.brand[lang],
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: blogPage.title[lang],
            item: blogUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: entry.title,
          },
        ],
      },
    ],
  };
}
