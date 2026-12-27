import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const digest = text => createHash("sha256").update(text).digest("hex");

function attr(tag, name) {
  return tag.match(new RegExp("\\s" + name + '="([^"]*)"', "i"))?.[1];
}

// Ignore font/CSS build fingerprints for notifications, but retain the full
// file hash for verifying that the deployed bytes match this release.
export function contentHash(html) {
  const [head, body] = html.split("</head>");
  const tags = head.match(/<title>[^<]*<\/title>|<meta\b[^>]*>|<link rel="(?:canonical|alternate)"[^>]*>|<script type="application\/ld\+json">[\s\S]*?<\/script>/gi);
  return digest(JSON.stringify([tags, body]));
}

// These are generated tags, not arbitrary HTML. Fail closed on a change of renderer.
export function inspect(html, url, base) {
  const route = url.slice(base.length);
  const lang = route.startsWith("/en/") ? "en" : "zh-CN";
  const head = html.split("</head>")[0];
  const links = head.match(/<link\b[^>]*>/gi) || [];
  const meta = head.match(/<meta\b[^>]*>/gi) || [];
  assert.equal(attr(head.match(/<html\b[^>]*>/i)?.[0] || "", "lang"), lang, url);
  assert.match(head, /<title>[^<]+<\/title>/i, url);
  assert.match(html, /<h1\b[^>]*>[\s\S]+?<\/h1>/i, url);
  assert(!meta.some(t => /^(robots|googlebot|bingbot)$/i.test(attr(t,"name")) &&
    /\b(noindex|nofollow|none)\b/i.test(attr(t,"content"))), "robots " + url);
  assert.deepEqual(links.filter(t => attr(t,"rel") === "canonical").map(t => attr(t,"href")), [url], "canonical " + url);
  assert.deepEqual(meta.filter(t => attr(t,"property") === "og:url").map(t => attr(t,"content")), [url], "og:url " + url);
  for (const [locale, part] of [["zh-CN","zh"],["en","en"],["x-default","zh"]]) {
    const expected = base + "/" + part + route.slice(3);
    assert.deepEqual(links.filter(t => attr(t,"rel") === "alternate" && attr(t,"hreflang") === locale)
      .map(t => attr(t,"href")), [expected], "hreflang " + url);
  }
  if (!base.includes("localhost")) assert(!/https?:\/\/localhost/.test(html), url);
  const data = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  assert(data.length, "JSON-LD " + url);
  for (const [, body] of data) JSON.parse(body);
  const result = new Set();
  for (const tag of html.match(/<a\b[^>]*>/gi) || []) {
    const href = attr(tag,"href");
    if (!href || /\bnofollow\b/.test(attr(tag,"rel") || "")) continue;
    const target = new URL(href, url);
    if (target.origin !== new URL(base).origin) continue;
    const address = target.origin + target.pathname;
    if (address.startsWith(base + "/") && /^\/(zh|en)(\/|$)/.test(address.slice(base.length))) {
      result.add(address);
    } else if (/^\/(zh|en)(\/|$)/.test(target.pathname)) {
      throw new Error("Link escapes project path " + address);
    }
  }
  return result;
}

export async function verifyExport(dir, base, expected) {
  const xml = await readFile(path.join(dir, "sitemap.xml"), "utf8");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(urls.slice().sort(), expected.map(p => base + p + "/").sort(), "sitemap vs published sources");
  const txt = await readFile(path.join(dir, "sitemap.txt"), "utf8");
  assert.deepEqual(txt.trim().split(/\r?\n/), urls, "sitemap.txt mismatch");
  const hashes = {};
  const content = {};
  const graph = new Map();
  for (const url of urls) {
    const route = url.slice(base.length);
    const html = await readFile(path.join(dir, route, "index.html"), "utf8");
    graph.set(url, inspect(html, url, base));
    hashes[url] = digest(html);
    content[url] = contentHash(html);
  }
  const reached = new Set([base + "/zh/", base + "/en/"]);
  for (const page of reached) {
    for (const link of graph.get(page)) {
      assert(graph.has(link), page + " links to missing page " + link);
      reached.add(link);
    }
  }
  assert.deepEqual(urls.filter(url => !reached.has(url)), [], "Orphan pages");
  await writeFile(path.join(dir, "search-manifest.json"), JSON.stringify({base, sitemap: digest(xml), hashes, content}));
}
