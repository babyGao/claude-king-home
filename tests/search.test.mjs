import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { delta, send, verifyLive } from "../build/notify-indexnow.mjs";
import { digest, inspect, contentHash } from "../build/search-check.mjs";

const base = "https://example.org/site";
const home = base + "/zh/";
const post = home + "blog/post/";
const fixture = {base, sitemap:digest("xml"), hashes:{[home]:digest("homepage")}};
const request = async url => {
  if (url === home) return new Response("homepage");
  if (url === base + "/key.txt") return new Response("key");
  if (url === base + "/sitemap.xml") return new Response("xml");
  return new Response("", {status:404});
};

test("only project additions, changes and removals are submitted", () => {
  assert.deepEqual(delta(fixture, fixture), []);
  assert.deepEqual(delta(fixture, null), [home]);
  const before = {...fixture, hashes:{[home]:digest("old"), [post]:digest("deleted")}};
  assert.deepEqual(delta(fixture, before), [home, post]);
  assert.throws(() => delta(fixture, {...fixture, hashes:{[base + "/../other"]:digest("x")}}));
});

test("stale release, blocked page, missing key or undeleted URL stops submission", async () => {
  await verifyLive(fixture,[post],"key",request);
  await assert.rejects(verifyLive({...fixture,sitemap:"stale"},[],"key",request));
  await assert.rejects(verifyLive(fixture,[],"wrong-key",request));
  await assert.rejects(verifyLive(fixture,[post],"key",u => u === post ? request(home) : request(u)));
  await assert.rejects(verifyLive(fixture,[],"key",u => u === home ?
    new Response("homepage",{headers:{"X-Robots-Tag":"noindex"}}) : request(u)));
});

test("empty delta does not POST and a receipt never proves indexing", async () => {
  const stub = status => async () => new Response(null,{status});
  await send(base,"key",[],stub(500));
  await assert.rejects(send(base,"key",[home],stub(429)));
  assert.match(await send(base,"key",[home],stub(202)), /pending/);
  assert.match(await send(base,"key",[home],stub(200)), /unconfirmed/);
});

test("rendered English article must be self-canonical, linked and indexable", async () => {
  const manifest = JSON.parse(await readFile("out/search-manifest.json","utf8"));
  const url = Object.keys(manifest.hashes).find(u => /\/en\/blog\/[^/]+\/$/.test(u));
  const html = await readFile("out" + url.slice(manifest.base.length) + "index.html","utf8");
  assert(inspect(html,url,manifest.base).size > 0);
  for (const bad of [
    html.replace('lang="en"', 'lang="zh-CN"'),
    html.replace('rel="canonical"', 'rel="shortlink"'),
    html.replace("</head>",'<meta name="bingbot" content="noindex"></head>'),
  ]) assert.throws(() => inspect(bad,url,manifest.base));
});

test("fonts alone do not trigger IndexNow but title and body changes do", () => {
  const page = '<html><head><style>abc</style><title>Example</title></head><body>Original</body></html>';
  const version = text => ({...fixture, hashes:{[home]:digest(text)}, content:{[home]:contentHash(text)}});
  assert.deepEqual(delta(version(page), version(page.replace("abc","xyz"))), []);
  assert.deepEqual(delta(version(page), version(page.replace("Example","New"))), [home]);
  assert.deepEqual(delta(version(page), version(page.replace("Original","Revised"))), [home]);
});

test("exported pages inject attribution script and preserve Referer on shop & /sku/ links", async () => {
  const html = await readFile("out/zh/index.html", "utf8");
  assert.match(html, /data-analytics="attribution"/);
  assert.match(html, /47\.84\.241\.104/);
  assert.match(html, /data-analytics="clarity"/);
  const shopAnchors = [...html.matchAll(/<a\b[^>]*(?:16688\.com\.cn|47\.84\.241\.104\/sku\/)[^>]*>/gi)].map(m => m[0]);
  assert.ok(shopAnchors.length > 0, "expected shop or /sku/ outbound links on homepage");
  for (const tag of shopAnchors) {
    assert.doesNotMatch(tag, /\brel="[^"]*noreferrer/i, "shop link must not strip Referer: " + tag);
    assert.match(tag, /\brel="[^"]*\bsponsored\b/i, "shop link must declare rel=sponsored: " + tag);
  }
});

test("root index has no navigator.language conflict, legacy 404 redirects, thin stubs excluded, and zero dead G67600937", async () => {
  const rootHtml = await readFile("out/index.html", "utf8");
  assert.doesNotMatch(rootHtml, /navigator\.language/);
  assert.match(rootHtml, /rel="canonical"[^>]*\/zh\//);

  const legacyZh = await readFile("out/zh/blog/claude-rent-commute-calculator/index.html", "utf8");
  assert.match(legacyZh, /noindex,\s*follow/i);
  assert.match(legacyZh, /claude-nvda-equity-research-memo\//);

  const sitemap = await readFile("out/sitemap.xml", "utf8");
  for (const stub of ["orchestrating-parallel-research", "playwright-cli", "sketch-tech-illustration", "technical-writer"]) {
    assert.doesNotMatch(sitemap, new RegExp(stub), "thin stub must not be in sitemap: " + stub);
  }

  const manifest = JSON.parse(await readFile("out/search-manifest.json", "utf8"));
  for (const url of Object.keys(manifest.hashes)) {
    const pageHtml = await readFile("out" + url.slice(manifest.base.length) + "index.html", "utf8");
    assert.doesNotMatch(pageHtml, /G67600937/, "dead SKU G67600937 found in " + url);
  }
});
