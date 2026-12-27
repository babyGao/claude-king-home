/**
 * 渲染测试（克劳德大王主页：仅保留文章集合与店铺主页）。
 */

import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

const COLLECTIONS = [{ name: "posts", path: "blog" }];

async function render(pathname, headers = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html", host: "localhost", ...headers },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

async function renderHtml(pathname, headers) {
  const response = await render(pathname, headers);
  assert.equal(response.status, 200, `${pathname} 应该返回 200`);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("根路径按浏览器语言跳转", async () => {
  const zh = await render("/", { "accept-language": "zh-CN,zh;q=0.9,en;q=0.8" });
  assert.equal(zh.status, 307);
  assert.match(zh.headers.get("location") ?? "", /\/zh$/);

  const en = await render("/", { "accept-language": "en-US,en;q=0.9" });
  assert.equal(en.status, 307);
  assert.match(en.headers.get("location") ?? "", /\/en$/);

  const other = await render("/", { "accept-language": "de-DE,de;q=0.9" });
  assert.equal(other.status, 307);
  assert.match(other.headers.get("location") ?? "", /\/(zh|en)$/);
});

test("两种语言的首页都能渲染，且包含头像、文章与一号馆入口（无项目/论文入口）", async () => {
  const zh = await renderHtml("/zh");
  assert.match(zh, /lang="zh-CN"/);
  assert.match(zh, /<title>[^<]+<\/title>/);
  assert.match(zh, /avatar\.png/);
  assert.match(zh, /gpt-plus-direct\.jpg/);
  assert.match(zh, /gemini-pro-ios\.jpg/);
  assert.match(zh, /residential-ip\.jpg/);
  assert.match(zh, /https:\/\/www\.16688\.com\.cn\/shop\/CLAUDEKING-NO1/);
  assert.doesNotMatch(zh, /href="\/zh\/projects"/);
  assert.doesNotMatch(zh, /href="\/zh\/research"/);

  const en = await renderHtml("/en");
  assert.match(en, /lang="en"/);
  assert.match(en, /https:\/\/www\.16688\.com\.cn\/shop\/CLAUDEKING-NO1/);

  for (const { path } of COLLECTIONS) {
    assert.match(zh, new RegExp(`href="/zh/${path}"`), `中文首页缺少 ${path} 的入口`);
    assert.match(en, new RegExp(`href="/en/${path}"`), `英文首页缺少 ${path} 的入口`);
  }
});

test("文章列表页两种语言都能渲染且可互相切换", async () => {
  for (const { path } of COLLECTIONS) {
    const zh = await renderHtml(`/zh/${path}`);
    assert.match(zh, /<h1[^>]*>/);
    assert.match(zh, /<title>[^<]{15,}实战案例[^<]*<\/title>/);
    assert.match(zh, new RegExp(`href="/en/${path}"`));
    assert.ok(zh.includes(`href="/zh/${path}/`));

    const en = await renderHtml(`/en/${path}`);
    assert.match(en, /<h1[^>]*>/);
    assert.match(en, new RegExp(`href="/zh/${path}"`));
    assert.ok(en.includes(`href="/en/${path}/`));
  }
});

test("实战文章详情页可正确渲染正文、图片与表格", async () => {
  const huawei = await renderHtml("/zh/blog/claude-huawei-math-modeling");
  assert.match(huawei, /class="prose"/);
  assert.match(huawei, /01_dorm_contrast_comic\.png/);
  assert.match(huawei, /article-shop-card/);

  const kaggle = await renderHtml("/zh/blog/claude-kaggle-bronze");
  assert.match(kaggle, /class="prose"/);
  assert.match(kaggle, /<table>/);
  assert.match(kaggle, /02_data_pipeline_architecture\.png/);
});

test("SEO 结构化数据、双语 hreflang 与 Umami 转化埋点齐全", async () => {
  const zh = await renderHtml("/zh");
  assert.match(zh, /rel="canonical"/i);
  assert.match(zh, /hrefLang="zh-CN"/i);
  assert.match(zh, /hrefLang="en"/i);
  assert.match(zh, /hrefLang="x-default"/i);
  assert.match(zh, /data-umami-event="click-product"/);
  assert.match(zh, /data-umami-event="click-shop"/);

  const homeJsonLd = [...zh.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(homeJsonLd.length >= 1, "首页应包含 JSON-LD");
  const homeGraph = JSON.parse(homeJsonLd[0][1])["@graph"];
  assert.ok(homeGraph.some((n) => n["@type"] === "Organization"));
  assert.ok(homeGraph.some((n) => n["@type"] === "WebSite"));
  assert.ok(homeGraph.some((n) => n["@type"] === "ItemList"));

  const article = await renderHtml("/zh/blog/claude-huawei-math-modeling");
  assert.match(article, /hrefLang="x-default"/i);
  assert.match(article, /data-umami-event-article="claude-huawei-math-modeling"/);
  const articleJsonLd = [...article.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(articleJsonLd.length >= 1, "文章页应包含 JSON-LD");
  const articleGraph = JSON.parse(articleJsonLd[0][1])["@graph"];
  assert.ok(articleGraph.some((n) => n["@type"] === "TechArticle"));
  assert.ok(articleGraph.some((n) => n["@type"] === "BreadcrumbList"));
});

test("不存在的语言、栏目和文章返回 404", async () => {
  assert.equal((await render("/fr")).status, 404);
  assert.equal((await render("/zh/projects")).status, 404);
  assert.equal((await render("/zh/research")).status, 404);
  assert.equal((await render("/zh/blog/definitely-not-a-real-post")).status, 404);
});

test("代码里写死引用的头像与馆藏艺术图都存在", async () => {
  const constellation = await readFile(
    new URL("app/components/Constellation.tsx", templateRoot),
    "utf8",
  );
  const files = [...constellation.matchAll(/file:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(files.length > 0, "没在组件里找到任何小图引用");

  await Promise.all([
    ...files.map((name) => access(new URL(`public/art/${name}.jpg`, templateRoot))),
    access(new URL("public/products/gpt-plus-direct.jpg", templateRoot)),
    access(new URL("public/products/gemini-pro-ios.jpg", templateRoot)),
    access(new URL("public/products/residential-ip.jpg", templateRoot)),
    access(new URL("public/avatar.png", templateRoot)),
    access(new URL("public/og.png", templateRoot)),
    access(new URL("public/favicon.svg", templateRoot)),
  ]);
});

test("文章封面图与正文引用图片都存在", async () => {
  const missing = [];
  const dirUrl = new URL("content/posts/", templateRoot);
  const names = (await readdir(dirUrl)).filter((n) => n.endsWith(".md"));

  for (const name of names) {
    const raw = await readFile(new URL(name, dirUrl), "utf8");
    const cover = raw.match(/^cover:\s*(\S+)\s*$/m)?.[1];
    const inlineImgs = [...raw.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)\)/g)].map((m) => m[1]);

    for (const imgPath of [cover, ...inlineImgs].filter(Boolean)) {
      if (!imgPath.startsWith("/")) continue;
      try {
        await access(new URL(`public${imgPath}`, templateRoot));
      } catch {
        missing.push(`content/posts/${name} -> ${imgPath}`);
      }
    }
  }

  assert.deepEqual(missing, [], `这些图片找不到文件：\n${missing.join("\n")}`);
});
