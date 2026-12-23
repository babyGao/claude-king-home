/**
 * 内容数据层：克劳德大王主页仅保留文章（posts）集合。
 *
 *     content/posts/<短名>.<语言>.md
 *
 * 同一个短名的中英两个文件会被认成同一篇文章的两个版本，读者切换语言时停在同一篇上。
 * 只写一种语言也可以，另一种语言的读者会看到原文加一句提示。
 */

import { DEFAULT_LOCALE, LOCALES, isLocale, localePath, type Locale } from "./i18n";
import { autoExcerpt, parseFrontmatter, readingMinutes, renderMarkdown } from "./markdown";

export const COLLECTIONS = ["posts"] as const;
export type Collection = (typeof COLLECTIONS)[number];

/** 目录叫 posts，网址段叫 blog */
export const COLLECTION_PATH: Record<Collection, string> = {
  posts: "blog",
};

/** 拼一篇文章的站内地址 */
export function entryHref(locale: Locale, collection: Collection, slug: string): string {
  return localePath(locale, `${COLLECTION_PATH[collection]}/${slug}`);
}

/** 外部链接：显示的字 + 地址 */
export type EntryLink = { label: string; url: string };

export type Entry = {
  collection: Collection;
  slug: string;
  /** 这份内容实际是用哪种语言写的 */
  locale: Locale;
  title: string;
  /** ISO 日期字符串，用来排序 */
  date: string;
  summary: string;
  cover: string;
  category: string;
  tags: string[];
  featured: boolean;
  year: string;
  role: string;
  status: string;
  venue: string;
  authors: string[];
  links: EntryLink[];
  /** 渲染好的正文 HTML */
  html: string;
  /** 估算阅读时长（分钟） */
  minutes: number;
};

/** 列表页用不到正文，去掉 html 省一大截数据 */
export type EntryListItem = Omit<Entry, "html"> & {
  /** true 表示这条没有当前语言的版本，显示的是另一种语言的原文 */
  isFallback: boolean;
};

const RAW: Record<Collection, Record<string, string>> = {
  posts: import.meta.glob("../content/posts/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
  }) as Record<string, string>,
};

/** 集合 -> 短名 -> 语言 -> 内容 */
const index = new Map<Collection, Map<string, Map<Locale, Entry>>>(
  COLLECTIONS.map((collection) => [collection, buildIndex(collection)]),
);

function buildIndex(collection: Collection): Map<string, Map<Locale, Entry>> {
  const result = new Map<string, Map<Locale, Entry>>();

  for (const [path, raw] of Object.entries(RAW[collection])) {
    const fileName = path.split("/").pop() ?? "";
    const match = fileName.match(/^(.+)\.([a-z]{2})\.md$/i);

    if (!match) continue;

    const [, slug, localeCode] = match;
    const locale = localeCode.toLowerCase();
    if (!isLocale(locale)) continue;

    const { data, body } = parseFrontmatter(raw);

    if (String(data.draft ?? "").toLowerCase() === "true") continue;

    const entry: Entry = {
      collection,
      slug,
      locale,
      title: asText(data.title) || slug,
      date: asText(data.date),
      summary: asText(data.summary) || autoExcerpt(body),
      cover: asText(data.cover),
      category: asText(data.category),
      tags: asList(data.tags),
      featured: String(data.featured ?? "").toLowerCase() === "true",
      year: asText(data.year),
      role: asText(data.role),
      status: asText(data.status),
      venue: asText(data.venue),
      authors: asList(data.authors),
      links: asLinks(data.links),
      html: renderMarkdown(body),
      minutes: readingMinutes(body),
    };

    const byLocale = result.get(slug) ?? new Map<Locale, Entry>();
    byLocale.set(locale, entry);
    result.set(slug, byLocale);
  }

  return result;
}

function asText(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value.join(", ");
  return value ?? "";
}

function asList(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

/** "标题|https://…" 拆成 { label, url }；没写竖线就拿地址当显示文字 */
function asLinks(value: string | string[] | undefined): EntryLink[] {
  return asList(value)
    .map((item) => {
      const bar = item.indexOf("|");
      if (bar === -1) return { label: item, url: item };
      return { label: item.slice(0, bar).trim(), url: item.slice(bar + 1).trim() };
    })
    .filter((link) => link.label && link.url);
}

/** 按请求语言取一条，没有对应语言版本就退回另一种语言 */
function resolve(
  collection: Collection,
  slug: string,
  locale: Locale,
): { entry: Entry; isFallback: boolean } | null {
  const byLocale = index.get(collection)?.get(slug);
  if (!byLocale) return null;

  const exact = byLocale.get(locale);
  if (exact) return { entry: exact, isFallback: false };

  for (const candidate of [DEFAULT_LOCALE, ...LOCALES]) {
    const fallback = byLocale.get(candidate);
    if (fallback) return { entry: fallback, isFallback: true };
  }

  return null;
}

/** 列表页用：某个语言下某个集合的全部内容，按日期倒序 */
export function getEntries(collection: Collection, locale: Locale): EntryListItem[] {
  const items: EntryListItem[] = [];

  for (const slug of index.get(collection)?.keys() ?? []) {
    const resolved = resolve(collection, slug, locale);
    if (!resolved) continue;

    const { html: _html, ...rest } = resolved.entry;
    void _html;
    items.push({ ...rest, isFallback: resolved.isFallback });
  }

  return items.sort(
    (a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug < b.slug ? 1 : -1),
  );
}

/** 首页用：最近几条。标了 featured 的排前面。 */
export function getHighlights(
  collection: Collection,
  locale: Locale,
  count: number,
): EntryListItem[] {
  const all = getEntries(collection, locale);
  const featured = all.filter((item) => item.featured);
  const rest = all.filter((item) => !item.featured);
  return [...featured, ...rest].slice(0, count);
}

/** 详情页用 */
export function getEntry(
  collection: Collection,
  locale: Locale,
  slug: string,
): { entry: Entry; isFallback: boolean } | null {
  return resolve(collection, slug, locale);
}

/** 详情页上一条 / 下一条，用来做页脚导航 */
export function getNeighbours(
  collection: Collection,
  locale: Locale,
  slug: string,
): { prev: EntryListItem | null; next: EntryListItem | null } {
  const all = getEntries(collection, locale);
  const at = all.findIndex((item) => item.slug === slug);
  if (at === -1) return { prev: null, next: null };
  return {
    prev: all[at - 1] ?? null,
    next: all[at + 1] ?? null,
  };
}

/** 预渲染用：某个集合下所有 (语言, 短名) 组合 */
export function getAllParams(collection: Collection): { lang: Locale; slug: string }[] {
  const params: { lang: Locale; slug: string }[] = [];
  for (const slug of index.get(collection)?.keys() ?? []) {
    for (const lang of LOCALES) {
      params.push({ lang, slug });
    }
  }
  return params;
}

/** 把 2026-12-23 显示成各语言习惯的写法 */
export function formatDate(date: string, locale: Locale): string {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  const year = parsed.getUTCFullYear();
  const month = parsed.getUTCMonth();
  const day = parsed.getUTCDate();

  const monthOnly = /^\d{4}-\d{2}$/.test(date);
  if (locale === "zh") return monthOnly ? `${year} 年 ${month + 1} 月` : `${year} 年 ${month + 1} 月 ${day} 日`;

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return monthOnly ? `${months[month]} ${year}` : `${months[month]} ${day}, ${year}`;
}

/** 列表里的日期用短格式，省得一行放不下 */
export function formatDateShort(date: string, locale: Locale): string {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  const year = parsed.getUTCFullYear();
  const month = parsed.getUTCMonth();
  const day = parsed.getUTCDate();

  const monthOnly = /^\d{4}-\d{2}$/.test(date);
  if (locale === "zh") return `${year}.${String(month + 1).padStart(2, "0")}${monthOnly ? "" : `.${String(day).padStart(2, "0")}`}`;

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return monthOnly ? `${months[month]} ${year}` : `${months[month]} ${day}, ${year}`;
}
