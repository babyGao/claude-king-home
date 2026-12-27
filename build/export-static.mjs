/**
 * 把构建好的站点导出成纯静态文件，用来发 GitHub Pages。
 *
 * 为什么需要这一步：vinext 产出的是一个 Cloudflare Worker 包，`dist/` 里
 * 一个 .html 都没有，页面是请求进来时现渲染的。GitHub Pages 只会发静态文件，
 * 所以这里在本地把 worker 跑起来，把每个页面抓下来存成 html。
 *
 * 做法：
 *   1. 从 /zh 和 /en 出发，顺着页面里的站内链接爬完整站（新增内容自动被收录）
 *   2. 每个地址存成 <路径>/index.html
 *   3. 删掉 Next 的客户端运行时脚本，但保留 JSON-LD 结构化数据，并在导出阶段按配置注入监控脚本与站长验证 meta
 *   4. 把 /_vinext/image?url=… 改回原图地址（静态托管没有那个优化端点）
 *   5. 把 canonical / hreflang / og:url / JSON-LD 里的 localhost 改写为含子路径的正式绝对 URL
 *   6. 自动生成符合 Google Search Central 规范的 robots.txt 与带双语 xhtml:link 的 sitemap.xml
 *   7. 生成 / 的语言跳转页、404.html、静态资源拷贝与 .nojekyll
 *
 * 用法：
 *   node build/export-static.mjs                                          # 根目录导出
 *   PAGES_BASE_PATH=/claude-king-home SITE_URL=https://babygao.github.io node build/export-static.mjs
 */

import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const outDir = path.join(root, "out");

const BASE_PATH = normalizeBasePath(process.env.PAGES_BASE_PATH);

function normalizeBasePath(raw) {
  if (!raw) return "";
  let value = raw.trim().replace(/\\/g, "/").replace(/\/+$/, "");
  if (!value) return "";
  if (/^[A-Za-z]:\//.test(value)) {
    value = value.slice(value.lastIndexOf("/") + 1);
  }
  value = value.replace(/^\/+/, "");
  return value ? `/${value}` : "";
}

/** 写进 canonical / hreflang / og:url / sitemap 的正式域名（自动拼上子路径前缀，避免丢路径） */
const RAW_SITE_URL = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");
const FULL_SITE_URL = RAW_SITE_URL
  ? BASE_PATH && !RAW_SITE_URL.endsWith(BASE_PATH)
    ? `${RAW_SITE_URL}${BASE_PATH}`
    : RAW_SITE_URL
  : "";

/** sitemap.xml / robots.txt 使用的绝对站点根地址 */
const SITEMAP_BASE_URL = FULL_SITE_URL || "https://babygao.github.io/claude-king-home";

const STATIC_ASSET_EXT_RE = /\.(?:png|jpe?g|gif|svg|webp|ico|css|js|mjs|json|xml|txt|woff2?|ttf|eot|pdf|mp4|webm)$/i;

/** 给静态导出的页面路由补齐尾斜杠，对齐 GitHub Pages `<path>/index.html` 的 HTTP 200 地址，杜绝 canonical/sitemap/内链命中 301 */
function ensureTrailingSlashOnPath(p) {
  if (!p) return "/";
  const m = p.match(/^([^#?]*)(.*)$/);
  const base = m ? m[1] : p;
  const suffix = m ? m[2] : "";
  if (!base || base.endsWith("/") || STATIC_ASSET_EXT_RE.test(base)) return p;
  return `${base}/${suffix}`;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizePageUrlsTrailingSlash(html) {
  let out = html;
  const relPrefix = BASE_PATH ? `${BASE_PATH}/` : "/";
  const relRe = new RegExp(`href="(${escapeRegExp(relPrefix)}(?:zh|en)(?:/[^"#?]*)?(?:[#?][^"]*)?)"`, "g");
  out = out.replace(relRe, (_, url) => `href="${ensureTrailingSlashOnPath(url)}"`);

  if (FULL_SITE_URL) {
    const absRe = new RegExp(`(${escapeRegExp(FULL_SITE_URL)}/(?:zh|en)(?:/[^"'<\\s#?\\\\},]*)?)([#?][^"'<\\s\\\\},]*)?`, "g");
    out = out.replace(absRe, (_, base, suffix = "") => `${ensureTrailingSlashOnPath(base)}${suffix}`);
  }
  return out;
}

/** 读取 content/site.ts 里的 analytics 默认配置，并允许环境变量覆盖 */
async function loadAnalyticsConfig() {
  const siteTs = await readFile(path.join(root, "content", "site.ts"), "utf8");
  const blockMatch = siteTs.match(/export const analytics\s*=\s*\{([\s\S]*?)\};/);
  const block = blockMatch ? blockMatch[1] : "";
  const readKey = (key) => {
    const m = block.match(new RegExp(`${key}\\s*:\\s*"([^"]*)"`));
    return m ? m[1].trim() : "";
  };

  return {
    umamiWebsiteId: (process.env.UMAMI_WEBSITE_ID || readKey("umamiWebsiteId")).trim(),
    umamiScriptUrl: (
      process.env.UMAMI_SCRIPT_URL ||
      readKey("umamiScriptUrl") ||
      "https://cloud.umami.is/script.js"
    ).trim(),
    clarityProjectId: (process.env.CLARITY_PROJECT_ID || readKey("clarityProjectId")).trim(),
    cloudflareBeaconToken: (
      process.env.CF_BEACON_TOKEN || readKey("cloudflareBeaconToken")
    ).trim(),
    googleSiteVerification: (
      process.env.GOOGLE_SITE_VERIFICATION || readKey("googleSiteVerification")
    ).trim(),
    bingSiteVerification: (
      process.env.BING_SITE_VERIFICATION || readKey("bingSiteVerification")
    ).trim(),
  };
}

function escapeAttr(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildVerificationTags(cfg) {
  const tags = [];
  if (cfg.googleSiteVerification) {
    tags.push(
      `<meta name="google-site-verification" content="${escapeAttr(cfg.googleSiteVerification)}" />`,
    );
  }
  if (cfg.bingSiteVerification) {
    tags.push(`<meta name="msvalidate.01" content="${escapeAttr(cfg.bingSiteVerification)}" />`);
  }
  return tags.join("\n");
}

/** 构造要注入 <head> 的站长验证 meta 与流量监控脚本（仅注入已配置项） */
function buildHeadInjections(cfg) {
  const tags = [];
  const verification = buildVerificationTags(cfg);
  if (verification) tags.push(verification);
  if (cfg.umamiWebsiteId) {
    tags.push(
      `<script defer data-analytics="umami" src="${escapeAttr(cfg.umamiScriptUrl)}" data-website-id="${escapeAttr(cfg.umamiWebsiteId)}"></script>`,
    );
  }
  if (cfg.clarityProjectId) {
    const idJson = JSON.stringify(cfg.clarityProjectId);
    tags.push(
      `<script type="text/javascript" data-analytics="clarity">(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${idJson});</script>`,
    );
  }
  if (cfg.cloudflareBeaconToken) {
    const beacon = JSON.stringify({ token: cfg.cloudflareBeaconToken });
    tags.push(
      `<script defer data-analytics="cloudflare" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${escapeAttr(beacon)}'></script>`,
    );
  }

  return tags.join("\n");
}

const analyticsConfig = await loadAnalyticsConfig();
const verificationInjection = buildVerificationTags(analyticsConfig);
const headInjection = buildHeadInjections(analyticsConfig);

const worker = (await import(new URL("../dist/server/index.js", import.meta.url).href)).default;

const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };

async function render(pathname, headers = {}) {
  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html", host: "localhost", ...headers },
    }),
    env,
    ctx,
  );
}

/**
 * 页面后处理：
 * 去掉客户端运行时脚本（保留 JSON-LD）、把图片改回原图、给站内链接加上子路径前缀、
 * 改写正式绝对域名并按配置注入监控/站长验证标签。
 */
function transform(html) {
  let out = html;

  // 1. 图片：/_vinext/image?url=%2Fart%2Fx.jpg&w=640&q=75  →  /art/x.jpg
  const unwrapImage = (value) =>
    value.replace(/\/_vinext\/image\?([^"'\s]+)/g, (whole, query) => {
      const params = new URLSearchParams(query.replace(/&amp;/g, "&"));
      const original = params.get("url");
      return original ? decodeURIComponent(original) : whole;
    });
  out = unwrapImage(out);

  out = out
    .replace(/\s(?:srcset|sizes|imagesrcset|imagesizes)="[^"]*"/gi, "")
    .replace(/<link\b[^>]*\brel="preload"[^>]*\bas="image"[^>]*>/gi, "");

  // 2. 删掉 Next 的客户端运行时脚本，但保留 JSON-LD 结构化数据。
  out = out.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/gi, (whole, attrs) =>
    /\btype=["']application\/ld\+json["']/i.test(attrs) ? whole : "",
  );
  out = out.replace(/<link\b[^>]*\brel="modulepreload"[^>]*>/gi, "");
  out = out.replace(/<link\b[^>]*\brel="preload"[^>]*\bas="script"[^>]*>/gi, "");

  // 3. 子路径部署时，把站内绝对地址统一加前缀。
  if (BASE_PATH) out = addBasePath(out);

  // 4. canonical / hreflang / og:url / JSON-LD 里的 localhost 换成含子路径的正式绝对域名
  if (FULL_SITE_URL) {
    out = out.replace(/https?:\/\/localhost(?::\d+)?/g, FULL_SITE_URL);
  }

  // 4.5 静态导出页面路由统一补齐尾斜杠（与 GitHub Pages <path>/index.html 的 200 地址一致）
  out = normalizePageUrlsTrailingSlash(out);

  // 5. 注入站长验证 meta 与流量监控脚本（若已配置）
  if (headInjection && out.includes("</head>")) {
    out = out.replace("</head>", `${headInjection}\n</head>`);
  }

  return out;
}

function addBasePath(text) {
  return text
    .replace(/(href|src)="\/(?!\/)/g, `$1="${BASE_PATH}/`)
    .replace(/url\(\s*(['"]?)\/(?!\/)/g, `url($1${BASE_PATH}/`);
}

function collectLinks(html) {
  const found = new Set();
  for (const match of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const href = match[1].replace(/\/$/, "") || "/";
    if (href.startsWith("//")) continue;
    if (/\.(png|jpe?g|svg|webp|ico|css|js|json|xml|txt|woff2?)$/i.test(href)) continue;
    if (href.startsWith("/_")) continue;
    found.add(href);
  }
  return found;
}

async function writePage(pathname, html) {
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  const dir = clean ? path.join(outDir, clean) : outDir;
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html, "utf8");
}

/** 读取文章 frontmatter 的 date，用于生成精准的 sitemap lastmod */
async function collectPostDates() {
  const postsDir = path.join(root, "content", "posts");
  const dateByPath = new Map();
  let latestDate = "";

  if (!existsSync(postsDir)) return { dateByPath, latestDate };

  for (const fileName of await readdir(postsDir)) {
    const match = fileName.match(/^(.+)\.(zh|en)\.md$/i);
    if (!match) continue;
    const [, slug, locale] = match;
    const raw = await readFile(path.join(postsDir, fileName), "utf8");
    const dateMatch = raw.match(/^date:\s*(\d{4}-\d{2}-\d{2})\s*$/m);
    if (!dateMatch) continue;
    const isoDate = dateMatch[1];
    dateByPath.set(`/${locale.toLowerCase()}/blog/${slug}`, isoDate);
    if (!latestDate || isoDate > latestDate) latestDate = isoDate;
  }

  return { dateByPath, latestDate };
}

/** 生成符合 Google Search Central 规范的双语 sitemap.xml */
function buildSitemapXml(renderedPaths, dateByPath, latestDate) {
  const uniquePaths = [...new Set(renderedPaths)].sort();
  const pathSet = new Set(uniquePaths);
  const fallbackDate = latestDate || new Date().toISOString().slice(0, 10);

  const urlBlocks = uniquePaths.map((pathname) => {
    const loc = `${SITEMAP_BASE_URL}${ensureTrailingSlashOnPath(pathname)}`;
    const lastmod = dateByPath.get(pathname) || fallbackDate;

    const localeMatch = pathname.match(/^\/(zh|en)(\/.*)?$/);
    const suffix = localeMatch ? localeMatch[2] || "" : "";
    const zhPath = `/zh${suffix}`;
    const enPath = `/en${suffix}`;

    const alternates = [];
    if (localeMatch) {
      if (pathSet.has(zhPath)) {
        alternates.push(
          `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escapeXml(`${SITEMAP_BASE_URL}${ensureTrailingSlashOnPath(zhPath)}`)}" />`,
        );
      }
      if (pathSet.has(enPath)) {
        alternates.push(
          `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(`${SITEMAP_BASE_URL}${ensureTrailingSlashOnPath(enPath)}`)}" />`,
        );
      }
      if (pathSet.has(zhPath)) {
        alternates.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${SITEMAP_BASE_URL}${ensureTrailingSlashOnPath(zhPath)}`)}" />`,
        );
      }
    }

    return [
      "  <url>",
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
      ...alternates,
      "  </url>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlBlocks,
    "</urlset>",
    "",
  ].join("\n");
}

function buildRobotsTxt() {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${SITEMAP_BASE_URL}/sitemap.xml`,
    `Sitemap: ${SITEMAP_BASE_URL}/sitemap.txt`,
    "",
  ].join("\n");
}

function buildSitemapTxt(renderedPaths) {
  const uniquePaths = [...new Set(renderedPaths)].sort();
  return uniquePaths.map((p) => `${SITEMAP_BASE_URL}${ensureTrailingSlashOnPath(p)}`).join("\n") + "\n";
}

// ---------- 开工 ----------

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

// 1. 爬页面
const queue = ["/zh", "/en"];
const seen = new Set(queue);
const rendered = [];
const failed = [];

while (queue.length) {
  const pathname = queue.shift();
  const response = await render(pathname);

  if (response.status !== 200) {
    failed.push(`${pathname} → HTTP ${response.status}`);
    continue;
  }

  const raw = await response.text();

  for (const link of collectLinks(raw)) {
    if (link === "/" || seen.has(link)) continue;
    seen.add(link);
    queue.push(link);
  }

  await writePage(pathname, transform(raw));
  rendered.push(pathname);
}

// 2. 根路径：静态托管没法读 Accept-Language，改成干净重定向至 /zh/（严禁放 noindex，否则会阻断根路径权重向 /zh/ 传递并触发 Google/Bing 信号冲突）
const zhHref = `${BASE_PATH}/zh/`;
const enHref = `${BASE_PATH}/en/`;
const rootCanonical = FULL_SITE_URL ? `${FULL_SITE_URL}/zh/` : zhHref;
await writeFile(
  path.join(outDir, "index.html"),
  `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>克劳德大王 · AI 实战方法论与整案交付</title>
<meta name="description" content="克劳德大王个人独立站：专注高校科研、学科竞赛、金融投研与工程开发 AI 整案交付实录。">
<meta name="robots" content="index, follow">
${verificationInjection}
<link rel="canonical" href="${escapeAttr(rootCanonical)}">
<link rel="alternate" hreflang="zh-CN" href="${escapeAttr(FULL_SITE_URL ? `${FULL_SITE_URL}/zh/` : zhHref)}">
<link rel="alternate" hreflang="en" href="${escapeAttr(FULL_SITE_URL ? `${FULL_SITE_URL}/en/` : enHref)}">
<link rel="alternate" hreflang="x-default" href="${escapeAttr(rootCanonical)}">
<meta http-equiv="refresh" content="0; url=${escapeAttr(zhHref)}">
<script>
  var target = /^zh\\b/i.test(navigator.language || "") ? ${JSON.stringify(zhHref)} : ${JSON.stringify(enHref)};
  location.replace(target);
</script>
</head>
<body>
<h1>克劳德大王 · AI 实战方法论与整案交付</h1>
<p><a href="${escapeAttr(zhHref)}">进入中文主页</a> · <a href="${escapeAttr(BASE_PATH ? `${BASE_PATH}/zh/blog/` : "/zh/blog/")}">全部实战文章</a> · <a href="${escapeAttr(enHref)}">English</a></p>
</body>
</html>
`,
  "utf8",
);

// 3. 404：GitHub Pages 找不到路径时会发这个文件
const notFound = await render("/zh/__definitely_missing__");
await writeFile(path.join(outDir, "404.html"), transform(await notFound.text()), "utf8");

// 4. 静态资源
if (existsSync(path.join(root, "dist/client"))) {
  await cp(path.join(root, "dist/client"), outDir, { recursive: true });
}
await cp(path.join(root, "public"), outDir, { recursive: true });

// 5. 拷进来的 css 里也有 url(/…)，子路径部署时同样要加前缀
if (BASE_PATH) {
  const assetsDir = path.join(outDir, "assets");
  if (existsSync(assetsDir)) {
    for (const name of await readdir(assetsDir)) {
      if (!name.endsWith(".css")) continue;
      const file = path.join(assetsDir, name);
      await writeFile(file, addBasePath(await readFile(file, "utf8")), "utf8");
    }
  }
}

// 6. 自动生成 robots.txt、双语 sitemap.xml 与纯文本 sitemap.txt（规避 GSC 对 github.io XML 偶发 Couldn't fetch）
const { dateByPath, latestDate } = await collectPostDates();
await writeFile(path.join(outDir, "robots.txt"), buildRobotsTxt(), "utf8");
await writeFile(
  path.join(outDir, "sitemap.xml"),
  buildSitemapXml(rendered, dateByPath, latestDate),
  "utf8",
);
await writeFile(
  path.join(outDir, "sitemap.txt"),
  buildSitemapTxt(rendered),
  "utf8",
);

// 7. 关掉 Jekyll。它会忽略下划线开头的目录，而字体正好在 assets/_vinext_fonts/ 下。
await writeFile(path.join(outDir, ".nojekyll"), "", "utf8");

// 8. 自定义域名：GitHub Pages 靠仓库里的 CNAME 文件认域名
if (process.env.PAGES_CNAME) {
  await writeFile(path.join(outDir, "CNAME"), `${process.env.PAGES_CNAME}\n`, "utf8");
}

// ---------- 自检 ----------

const sample = await readFile(path.join(outDir, "zh", "index.html"), "utf8");
const problems = [];

const scriptTags = [...sample.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const unauthorizedScripts = scriptTags.filter(
  ([, attrs]) =>
    !/\btype=["']application\/ld\+json["']/i.test(attrs) &&
    !/\bdata-analytics=["'](umami|clarity|cloudflare)["']/i.test(attrs),
);
if (unauthorizedScripts.length > 0) {
  problems.push(`首页仍残留未授权的 <script>（${unauthorizedScripts.length} 个）`);
}

const jsonLdTags = scriptTags.filter(([, attrs]) =>
  /\btype=["']application\/ld\+json["']/i.test(attrs),
);
if (jsonLdTags.length === 0) {
  problems.push("首页缺少 application/ld+json 结构化数据");
} else {
  for (const [, , body] of jsonLdTags) {
    try {
      JSON.parse(body);
    } catch {
      problems.push("首页 JSON-LD 不是合法 JSON");
    }
  }
}

if (!/<link\b[^>]*\brel="canonical"/i.test(sample)) problems.push("首页缺少 rel=canonical");
if (FULL_SITE_URL && !sample.includes(`href="${FULL_SITE_URL}/zh/"`)) {
  problems.push("首页 canonical 未带尾斜杠（会触发 GitHub Pages 301 循环）");
}
if (!/hrefLang="x-default"/i.test(sample)) problems.push("首页缺少 hreflang=x-default");
const sitemapSample = existsSync(path.join(outDir, "sitemap.xml"))
  ? await readFile(path.join(outDir, "sitemap.xml"), "utf8")
  : "";
const badSitemapLocs = [...sitemapSample.matchAll(/<loc>([^<]+)<\/loc>/gi)]
  .map((m) => m[1].trim())
  .filter((u) => !u.endsWith("/"));
if (badSitemapLocs.length > 0) {
  problems.push(`sitemap.xml 存在不带尾斜杠的 301 地址（${badSitemapLocs.length} 条，如 ${badSitemapLocs[0]}）`);
}
if (FULL_SITE_URL && /https?:\/\/localhost/i.test(sample)) {
  problems.push("首页仍残留 http://localhost 链接");
}
if (/_vinext\/image/.test(sample)) problems.push("首页仍指向图片优化端点");
if (/\ssrcset=/i.test(sample)) problems.push("首页仍残留未清理的 srcset/srcSet");
if (BASE_PATH && sample.includes('"/avatar.png"')) problems.push("avatar.png 漏加子路径前缀");
if (!existsSync(path.join(outDir, "robots.txt"))) problems.push("缺少 robots.txt");
if (!existsSync(path.join(outDir, "sitemap.xml"))) problems.push("缺少 sitemap.xml");
if (!existsSync(path.join(outDir, "art"))) problems.push("public/art 没拷进来");
if (!existsSync(path.join(outDir, "assets"))) problems.push("dist/client/assets 没拷进来");

console.log(`静态导出完成：${rendered.length} 个页面 → out/`);
console.log(`  ${rendered.sort().join("\n  ")}`);
if (BASE_PATH) console.log(`子路径前缀：${BASE_PATH}`);
if (FULL_SITE_URL) console.log(`正式站点根地址：${FULL_SITE_URL}`);
console.log(`Sitemap 根地址：${SITEMAP_BASE_URL}/sitemap.xml`);
if (failed.length) console.log(`\n抓取失败：\n  ${failed.join("\n  ")}`);
if (problems.length) {
  console.error(`\n自检没过：\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log("自检通过：JSON-LD 合法、canonical/hreflang 完整、robots.txt 与 sitemap.xml 已生成、无残留客户端脚本。");
