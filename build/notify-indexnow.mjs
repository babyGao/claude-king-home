// npm run indexnow previews the delta. CI saves the plan BEFORE deployment so
// rerunning a failed notification rechecks the same URLs, including removals.
import { readFile, writeFile, readdir, appendFile } from "node:fs/promises";
import { setTimeout as wait } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { digest } from "./search-check.mjs";

function validate({base, hashes}) {
  const site = new URL(base);
  if (site.protocol !== "https:" || site.href.replace(/\/$/, "") !== base ||
      site.username || site.password || site.search || site.hash || !Object.keys(hashes).length)
    throw Error("Invalid project origin or empty manifest");
  for (const [url, hash] of Object.entries(hashes)) {
    if (!url.startsWith(base + "/") || !/^\/(zh|en)\/(?:blog\/(?:[a-zA-Z0-9_-]+\/)?)?$/.test(url.slice(base.length)) ||
        !/^[a-f0-9]{64}$/.test(hash)) throw Error("Invalid project page " + url);
  }
}

export function delta(next, before) {
  validate(next);
  if (before) {
    validate(before);
    if (next.base !== before.base) throw Error("Project mismatch");
  }
  const old = before?.hashes || {};
  return [...new Set([...Object.keys(next.hashes), ...Object.keys(old)])]
    .filter(url => next.hashes[url] !== old[url]);
}

async function get(url) {
  return fetch(url, {redirect:"error", signal: AbortSignal.timeout(15000), headers: {"Cache-Control":"no-cache"}});
}

async function retry(fn, attempts) {
  for (let i = 1; ; i++) {
    try { return await fn(); }
    catch (e) {
      if (i >= attempts) throw e;
      console.warn(i, e.message);
      await wait(10000);
    }
  }
}

async function prepare(save) {
  const next = JSON.parse(await readFile("out/search-manifest.json", "utf8"));
  validate(next);
  const before = await retry(async () => {
    const r = await get(next.base + "/search-manifest.json");
    if (r.status === 404) return null; // first deployment
    if (!r.ok) throw Error("Previous release HTTP " + r.status);
    return r.json();
  }, 3);
  const list = delta(next, before);
  console.log("Changed or removed", list.length, list);
  if (!save) return;
  const keyFile = (await readdir("public")).find(name => /^[a-f0-9]{32}\.txt$/i.test(name));
  if (!keyFile) throw Error("Missing IndexNow key file");
  const key = (await readFile("public/" + keyFile, "utf8")).trim();
  if (key + ".txt" !== keyFile) throw Error("IndexNow file mismatch");
  await writeFile("build/plan.json", JSON.stringify({next, before, key}));
}

export async function verifyLive(next, list, key, request = get) {
  const {base, hashes, sitemap} = next;
  async function match(url, expected) {
    const r = await request(url);
    if (!expected && [404,410].includes(r.status)) return;
    if (r.status !== 200 || !expected || /\b(noindex|none)\b/i.test(r.headers.get("x-robots-tag") || "") ||
        digest(await r.text()) !== expected) throw Error("Wrong live version " + url + " HTTP " + r.status);
  }
  await match(base + "/sitemap.xml", sitemap);
  const file = await request(base + "/" + key + ".txt");
  if (file.status !== 200 || (await file.text()).trim() !== key) throw Error("IndexNow key not live");
  const urls = [...new Set([...Object.keys(hashes), ...list])];
  for (let i = 0; i < urls.length; i += 4) {
    await Promise.all(urls.slice(i, i + 4).map(url => match(url, hashes[url])));
  }
}

export async function send(base, key, urlList, request = fetch) {
  if (!urlList.length) return "No changes. Skipped IndexNow.";
  const r = await request("https://api.indexnow.org/indexnow", {
    method:"POST", redirect:"error", signal:AbortSignal.timeout(30000),
    headers:{"Content-Type":"application/json; charset=utf-8"},
    body:JSON.stringify({host:new URL(base).host, key, keyLocation:base + "/" + key + ".txt", urlList}),
  });
  if (![200,202].includes(r.status)) throw Error("IndexNow HTTP " + r.status);
  return "IndexNow HTTP " + r.status + " · " + urlList.length + " URLs · " +
    (r.status === 202 ? "key validation pending" : "received") + " · indexing unconfirmed";
}

async function publish() {
  const {next, before, key} = JSON.parse(await readFile(new URL("./plan.json",import.meta.url), "utf8"));
  const urls = delta(next, before);
  if (new URL(process.env.PAGE_URL).href.replace(/\/+$/, "") !== next.base) throw Error("Unexpected Pages URL");
  await retry(() => verifyLive(next, urls, key), 12);
  const result = await send(next.base, key, urls);
  const summary = "Live checks passed for " + Object.keys(next.hashes).length + " pages. " + result + "\n" + urls.join("\n") + "\n";
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes("--publish")) await publish();
  else await prepare(process.argv.includes("--prepare"));
}
