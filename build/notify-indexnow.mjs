/**
 * 向 IndexNow（Bing / Yandex / Naver / Seznam，同时覆盖 ChatGPT Search 与 Copilot）
 * 推送站点最新 URL 列表，触发搜索引擎即时抓取与更新。
 *
 * 用法：
 *   node build/notify-indexnow.mjs
 *   SITE_BASE_URL=https://babygao.github.io/claude-king-home node build/notify-indexnow.mjs
 */

import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const SITE_BASE_URL = (process.env.SITE_BASE_URL || "https://babygao.github.io/claude-king-home")
  .trim()
  .replace(/\/+$/, "");

async function resolveKey() {
  if (process.env.INDEXNOW_KEY?.trim()) {
    return process.env.INDEXNOW_KEY.trim();
  }
  const publicDir = path.join(root, "public");
  if (!existsSync(publicDir)) {
    throw new Error("未找到 public/ 目录，无法自动定位 IndexNow 密钥文件");
  }
  const files = await readdir(publicDir);
  for (const name of files) {
    if (!/^[a-f0-9]{32}\.txt$/i.test(name)) continue;
    const expected = name.replace(/\.txt$/i, "");
    const content = (await readFile(path.join(publicDir, name), "utf8")).trim();
    if (content === expected) return expected;
  }
  throw new Error("public/ 下未找到有效的 32 位 IndexNow 密钥文件（<key>.txt）");
}

function extractLocsFromSitemap(xml) {
  const urls = [];
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/gi)) {
    const u = match[1].trim();
    if (u) urls.push(u);
  }
  return [...new Set(urls)];
}

async function resolveUrlList() {
  const localSitemap = path.join(root, "out", "sitemap.xml");
  if (existsSync(localSitemap) && process.env.USE_REMOTE_SITEMAP !== "1") {
    const xml = await readFile(localSitemap, "utf8");
    const urls = extractLocsFromSitemap(xml);
    if (urls.length > 0) return urls;
  }
  const sitemapUrl = `${SITE_BASE_URL}/sitemap.xml`;
  const resp = await fetch(sitemapUrl, { headers: { "User-Agent": "claude-king-home-indexnow/1.0" } });
  if (!resp.ok) {
    throw new Error(`拉取线上 sitemap 失败：${sitemapUrl} → HTTP ${resp.status}`);
  }
  const xml = await resp.text();
  const urls = extractLocsFromSitemap(xml);
  if (urls.length === 0) {
    throw new Error(`sitemap 中未解析到任何 <loc> URL：${sitemapUrl}`);
  }
  return urls;
}

async function waitForKeyLive(keyLocation, expectedKey, attempts = 6, delayMs = 5000) {
  for (let i = 1; i <= attempts; i += 1) {
    try {
      const resp = await fetch(keyLocation, {
        headers: { "Cache-Control": "no-cache", "User-Agent": "claude-king-home-indexnow/1.0" },
      });
      if (resp.ok) {
        const text = (await resp.text()).trim();
        if (text === expectedKey) return true;
      }
    } catch {
      // 忽略瞬时网络错误，继续重试
    }
    if (i < attempts) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return false;
}

const key = await resolveKey();
const parsed = new URL(SITE_BASE_URL);
const keyLocation = `${SITE_BASE_URL}/${key}.txt`;
const urlList = await resolveUrlList();

const keyLive = await waitForKeyLive(keyLocation, key);
if (!keyLive) {
  console.warn(`警告：尚未在线上读到密钥文件 ${keyLocation}，仍将尝试推送 IndexNow。`);
}

const payload = {
  host: parsed.host,
  key,
  keyLocation,
  urlList,
};

const resp = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "User-Agent": "claude-king-home-indexnow/1.0",
  },
  body: JSON.stringify(payload),
});

const bodyText = (await resp.text()).trim();
console.log(`IndexNow 推送结果：HTTP ${resp.status} (${urlList.length} 个 URL)`);
if (bodyText) console.log(`响应内容：${bodyText}`);

if (resp.status !== 200 && resp.status !== 202) {
  process.exitCode = 1;
}
