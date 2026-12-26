---
title: "First-Job Apartment Hunting as an Autonomous Agent Project: Full CLAUDE.md Spec for Commute, Subsidized Rentals & Lease Audits"
date: 2026-12-26
category: AI Field Notes
summary: "Don't use AI as a basic rent calculator—hand it a complete God's-eye project spec (`CLAUDE.md`) so Claude Code or Codex runs the entire workflow autonomously: subsidized housing checks, peak-hour door-to-door commutes, 3-tier break-even modeling, lease red-flag audits, and a ready-to-execute weekend viewing plan."
cover: /posts/claude-rent-commute-calculator/01_rent_commute_scale_cover.jpg
tags: [Claude Code, Agent Workflow, Apartment Hunting, Commute Cost, CLAUDE.md]
featured: true
authors: [Claude King]
venue: 2026 Graduate AI Agent Blueprint
links: [All Articles|/en/blog/, ChatGPT Plus Direct Top-Up|https://www.16688.com.cn/goods/G82116916, Claude King No. 1 Shop|https://www.16688.com.cn/shop/CLAUDEKING-NO1]
---

Most graduates ask AI a single shallow question: *"Which of these apartments is cheapest?"* That uses less than **5%** of an agentic model.

Framed as a real project with a crisp `CLAUDE.md`, **Claude Code or Codex** handles **80% of the entire workflow autonomously**: checking subsidized rental eligibility, modeling peak-hour door-to-door commutes, quantifying utility and time-cost break-evens, auditing draft leases for hidden fees, and delivering an ordered Saturday viewing route plus negotiation scripts.

![Hand-drawn watercolor scale balancing apartment keys and saved time against cheap coins and subway tracks](/posts/claude-rent-commute-calculator/01_rent_commute_scale_cover.jpg)

*Figure 1 · Sticker rent hides hours of peak-hour commute and utility markups.*

## 1. Why a ¥1,200/mo Paper Discount Loses Money

At a typical ¥8,000/mo graduate take-home (`¥46/h` nominal; conservative `0.5× = ¥23/h` time valuation):

| Option | Sticker Rent | Hidden Cash | Commute / mo | **True Cost** | **Eff. Wage** |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **A. Shared Flat ≤3 km (Res.)** | ¥3,000 | ¥0 | 10.9h (15m) | **¥3,250** | **¥43.3/h** |
| **B. Outer-Ring Loft (Comm.)** | ¥1,800 | +¥390 (util.+metro) | 54.4h (75m) | **¥3,440** | **¥35.0/h** |
| **C. Subsidized Rental (保租房)** | ¥2,700 | +¥80 (short metro) | 21.8h (30m) | **¥3,280** | **¥40.9/h** |

![Real Beijing Tiantongyuan rush-hour subway commute](/posts/claude-rent-commute-calculator/02_real_rush_hour_subway.jpg)

*Figure 2 · Real Tiantongyuan rush-hour platform in Beijing, where **29%** of commuters endure 60+ min one-way trips (CAUPD report), vs **81%** within 45 min in Shenzhen.*

![Salary versus commute time break-even rent discount heatmap](/posts/claude-rent-commute-calculator/04_salary_commute_heatmap.png)

*Figure 3 · Required monthly rent discount to break even vs a 15-minute apartment (`0.5×` wage + utility/metro gaps).*

## 2. Full End-to-End Agent Architecture (`rent-agent/`)

| Stage | Input | Autonomous Agent Output | Hard Gate |
| :--- | :--- | :--- | :--- |
| **01 Subsidized Housing** | City + degree/status | Lists official affordable-rental portals (≤90% market, ≤5%/yr cap, residential utilities) | Verified official portal only |
| **02 Peak Commute Audit** | Listings + office pin | Door-to-door peak-hour durations; drops >60m or ≥2 transfers | No off-peak estimates disguised as peak |
| **03 3-Tier Cost Model** | Rent + util. + transit | True cost table at `0.0×` / `0.5×` / `1.0×` wage valuation + Top 3 Pareto picks | Separate commercial vs residential utilities |
| **04 Lease Red-Flag Audit** | Draft lease PDF | Flags utility markups, deposit traps, repair clauses & lock-in >1 yr + counter-edits | Exact clause citations required |
| **05 Viewing Playbook** | Outputs 01–04 | Ordered half-day viewing route, inspection checklist & negotiation lines | Ready for immediate execution |

![Hand-drawn dark-pine editorial study desk distilling scattered listings into clear choices](/posts/claude-rent-commute-calculator/03_calm_decision_desk.jpg)

*Figure 4 · Turn messy listings, city rules, and contract drafts into four crisp deliverable files.*

Copy the `CLAUDE.md` ruleset from the [Chinese edition](/zh/blog/claude-rent-commute-calculator/) directly into an empty `rent-agent/` folder and let Claude Code or Codex run the full pipeline. Need reliable access for heavy agent workflows? Visit **[Claude King · No. 1 Shop](https://www.16688.com.cn/shop/CLAUDEKING-NO1)** for [ChatGPT Plus Direct Top-Up](https://www.16688.com.cn/goods/G82116916), [Gemini Pro iOS Top-Up](https://www.16688.com.cn/goods/G69445694), and [Dual-ISP Static Residential IP](https://www.16688.com.cn/goods/G67600937).
