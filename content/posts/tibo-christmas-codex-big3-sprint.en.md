---
title: "Tibo's Daily Codex Resets Over Christmas: Dual-Plus Switching & How the Big Three Handled Holiday Quotas"
date: 2026-12-26
category: AI Field Notes
summary: "After joking replies on X pushed OpenAI's Tibo to run consecutive daily Codex resets over Christmas, Anthropic kept half-rate 2x limits through Jan 3 and Google Antigravity refilled Gemini without shifting weekly clocks. Here is the firsthand tweet, dual-Plus setup, and Reddit/V2EX pulse."
cover: /posts/tibo-christmas-codex-big3-sprint/01_christmas_sprint_cover.jpg
tags: [Tibo, Codex Reset, ChatGPT Plus, GPT-6.3 Astra, Claude 5.6, Gemini Helium, Antigravity, Holiday Quotas]
featured: true
authors: [Claude King]
venue: December 2026 Christmas AI Developer Sprint Notes
links: [ChatGPT Plus Direct Top-Up|http://47.84.241.104/sku/G82116916, Gemini Pro iOS Top-Up|https://www.16688.com.cn/goods/G69445694, Dual-ISP Static Residential IP|http://47.84.241.104/sku/residential-ip, Claude King No. 1 Shop|https://www.16688.com.cn/shop/CLAUDEKING-NO1]
---

A single reply on X on Christmas Day was enough to make me open three refactor branches I had been postponing since October.

OpenAI Codex lead Thibault Sottiaux ("Tibo", `@thsottiaux`) had already dropped one holiday quota reset and scheduled a second for 4:00 PM PST on December 26. When `@kimmonismus` pushed back—arguing that resetting once and letting users save the second for later would be far more useful—Tibo skipped the PR script and replied: "How about I reset every single day for a few days. Also, merry Christmas Chubby."

What made the week genuinely unusual is that OpenAI wasn't the only lab opening the tap. Within roughly ten days, all three major model providers stacked their December releases alongside holiday quota perks: OpenAI (`GPT-6.3 Astra` + daily global resets), Anthropic (`Claude Opus/Sonnet 5.6` + two weeks of half-rate metering), and Google (`Gemini Helium` + an Antigravity holiday refill that leaves your existing weekly renewal date intact). If you usually ration prompts to avoid hitting weekly caps, this was the rare stretch where you could clear real backlog without babysitting every token.

![Minimalist warm-paper editorial illustration of a winter-night developer desk](/posts/tibo-christmas-codex-big3-sprint/01_christmas_sprint_cover.jpg)

*Figure 1 · A quiet winter desk window for clearing out the refactors and test debt piled up all quarter.*

## Why One ChatGPT Plus Account Still Hits a Wall During Daily Resets

Start with Tibo's reply on X directly—turning a two-reset holiday drop into consecutive daily refills on the spot:

![Firsthand screenshot of Tibo replying on X to promise daily resets for several days](/posts/tibo-christmas-codex-big3-sprint/02_tibo_daily_reset_tweet.jpg)

*Figure 2 · `@thsottiaux` on December 26, 2026, escalating the holiday reset from twice in 24 hours to consecutive daily refills.*

Anyone actually running heavy multi-file refactors in Codex with **GPT-6.3 Astra** bumps into the same mechanical limit within about two hours: **global resets refill your pool back to 100%, they never stack to 200%**. And a single **ChatGPT Plus** account has a tighter gate sitting in front of the weekly cap—the **5-hour rolling window**.

On one account, the loop gets frustrating fast. You try to drain today's weekly pool before tomorrow's reset overwrites it, kick off two serious refactors, slam into the 5-hour ceiling halfway through, and end up waiting around for a cooldown while unused weekly quota quietly disappears the next day.

My practical workaround over Christmas was running two separate personal ChatGPT Plus accounts side-by-side and swapping between them:

![Live side-by-side dual ChatGPT Plus quota status screenshot](/posts/tibo-christmas-codex-big3-sprint/03_dual_gpt_plus_switch.jpg)

*Figure 3 · Dual ChatGPT Plus status side-by-side: left account down to 26% on the 5h window (88% weekly), right account sitting at 100% / 100% ready to take over.*

There is no magic trick here—just two practical gains:

- **Almost no cooldown downtime**: As soon as the first account nears its 5-hour red line, switch to the second and keep pushing commits and tests. By the time the second account winds down, the first account's rolling window has recovered.
- **Much better utilization of daily resets**: Both accounts refill independently to 100% every day. One account routinely leaves quota on the table because of the 5-hour wall; rotating two lets you actually use the holiday headroom without paying for a top-tier seat.

## Comparing the Big Three's Holiday Quota Rules

Put the December model launches and holiday rules side by side, and three very different metering philosophies stand out. In the illustration below, left represents crisp daily resets, center represents two weeks of steady half-rate endurance, and right represents refilling the tank while leaving the original weekly clock untouched.

![Clean modern editorial illustration representing three distinct holiday quota rhythms](/posts/tibo-christmas-codex-big3-sprint/04_big3_christmas_editorial.jpg)

*Figure 4 · Three holiday quota patterns: daily global refills (OpenAI), two-week half-rate metering (Anthropic), and full top-offs that preserve your original renewal schedule (Google Antigravity).*

| Lab / Tool | Dec 2026 Model Highlights | Holiday Quota Rule | Moves Your Weekly Clock? | Best Fit in a Sprint |
| :--- | :--- | :--- | :--- | :--- |
| **OpenAI · Codex / GPT** | **GPT-6.3 Astra** (Dec 11; persistent coding, stronger audio/video & frontend); GPT-Live-1.2, GPT-6.2 Cyber | Consecutive **daily global resets** starting Dec 25, refilling 5h & weekly limits to 100% (non-stacking) | Yes—overwrites current cycle back to full | Spec-driven batch refactors, migration scripts, unit tests & automation |
| **Anthropic · Claude** | **Claude Opus 5.6 / Sonnet 5.6** (Dec 21; long-horizon agents, spatial reasoning & 3D builds) | **Dec 21 11:00 PT – Jan 3 16:00 PT:** automatic **2x capacity** (half-rate metering on 5h & weekly limits for eligible paid plans; API/cloud excluded). One-time manual reset **expired Dec 24 23:59 PT** | No—just halves the meter speed | System architecture, fuzzy specs, and hard cross-file debugging |
| **Google · Gemini** | **Gemini Helium** (Dec 18; successor to Hydrogen, tunable thinking up to Extra High, 1M context, lower repo-fix cost; plus Neon/Carbon & 15 concurrent Tasks) | **Antigravity** holiday reset refilling Gemini quotas for users | **No—original weekly renewal date stays untouched** | Whole-repo ingestion, literature synthesis, drafting `SPEC.md`, and prose edits |

## What Developers on Reddit and V2EX Actually Said

Reading through `r/codex`, `r/OpenAI`, `r/ClaudeAI`, and V2EX over the holiday weekend gives a much clearer read than any launch post:

1. **V2EX — joking about endless capacity while praising Google's clock rule**  
   Threads about Tibo mostly joked that it was impossible to burn through consecutive resets before the next one landed, dragging half-forgotten side projects out of cold storage. When comparing directly with **Antigravity**, commenters kept circling the same detail: refilling quota *without* pushing back your existing weekly reset date is the cleanest perk you can give developers.
2. **Reddit (`r/codex` & `r/OpenAI`) — grateful for the drops, still asking for Banked Resets**  
   `@kimmonismus`'s comment echoed a long-standing complaint. Plenty of heavy users pointed out how frustrating it feels when a forced global reset hits hours before a natural renewal—or wipes out a reset they just triggered manually. Escalating to daily resets solved the short-term grumbling, though demand for on-demand banked reset tokens hasn't gone away.
3. **Reddit (`r/ClaudeAI`) — loving 2x metering, stung by the Dec 24 cutoff**  
   Half the feed happily shared multi-agent Claude Code runs under half-rate metering. The other half groaned over the one-time manual reset button disappearing after December 24 at 11:59 PM PT—timezone mix-ups and late logins left plenty of users comparing it to a Grinch moment. Meanwhile, developers connecting from mainland China remain wary of sudden account restrictions whenever network setups wobble.

Strip away the holiday hype, and developers basically want two things: predictable quota rules and an uninterrupted coding flow.

## A Simple Order of Operations to Clear Backlog

When all three promos overlap, the main mistake is burning the wrong model on the wrong step—don't spend Claude's reasoning headroom writing boilerplate unit tests, and don't ask Codex to wade through dozens of unorganized papers from scratch. Here is the sequence that worked cleanly for me:

| Step | Engine & Holiday Perk | Tasks Worth Throwing In | Practical Note |
| :--- | :--- | :--- | :--- |
| **1. Map the repo & lock scope** | Gemini Helium / Neon (Antigravity refill keeps your weekly clock) | Dependency audits, paper/doc summaries, untangling requirements | Feed everything into 1M context once and output a crisp `SPEC.md` with clear acceptance criteria |
| **2. Architecture & gnarly bugs** | Claude Opus / Sonnet 5.6 (2x half-rate through Jan 3) | Core refactors, concurrency/state bugs, edge-case design | Turn reasoning depth up while metering runs at 0.5x and settle the expensive decisions here |
| **3. Batch coding & unit tests** | Dual ChatGPT Plus rotating GPT-6.3 Astra / Codex (daily resets) | Implementing `SPEC.md`, migration scripts, test suites, CLI helpers | Swap to account B around 20% left on A's 5h window and land real commits before the next reset |
| **4. Cross-audit & final polish** | Claude review + Gemini editing | Pre-merge logic review, write-ups, and paper/doc editing | Switch models to catch blind spots and trim stiff phrasing out of docs |

Following that order cleared weeks of lingering branches over a three-day holiday stretch without leaving daily resets unused.

## Reference Setup Used in This Sprint

If you want a stable setup before January 3 without chasing failed payments or shared-IP risk flags, here are the official-channel options we keep on hand at [Claude King · No. 1 Shop](https://www.16688.com.cn/shop/CLAUDEKING-NO1) (24/7 automated delivery, 30-day subscription warranty):

- **Dual Plus / Codex**: [ChatGPT Plus Direct Top-Up (¥125.08)](http://47.84.241.104/sku/G82116916) tops up your own personal account so session history stays intact; accounts with official half-price eligibility can use [Half-Price Plus (¥75.79)](https://www.16688.com.cn/goods/G68167265). For single-account heavy workloads: [Codex Pro 100 5x (¥645)](https://www.16688.com.cn/goods/G72367905), [Codex Pro 200 20x (¥1173)](https://www.16688.com.cn/goods/G14420289), and [Codex 500-Credit Pack (¥156)](https://www.16688.com.cn/goods/G92252541).
- **Gemini & Antigravity**: [Gemini Pro Official iOS Direct Top-Up (¥108.13)](https://www.16688.com.cn/goods/G69445694) and [Gemini Ultra 5x (¥552)](https://www.16688.com.cn/goods/G59763064).
- **Network Stability for Claude 2x**: [Dual-ISP Static Residential IP (¥59 raw IP)](http://47.84.241.104/sku/residential-ip) paired with an isolated browser profile—see our [Claude Anti-Ban IP Guide](/en/blog/claude-antiban-residential-ip/) for troubleshooting details.

Further reading: [Big-3 Models Year-End Review](/en/blog/big3-models-2026-review/) · [Code-to-Film `render(t)` Pipeline Notes](/en/blog/ai-code-to-film-pipeline/).
