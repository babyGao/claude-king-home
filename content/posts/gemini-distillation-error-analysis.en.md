---
title: Handing an Entire Chemical Engineering Course Design to AI — A Completed 10,000 t/y Distillation Column Deliverable
date: 2026-12-26
category: AI Research & Engineering
summary: Instead of spending three sleepless weeks drawing McCabe-Thiele stairs on graph paper, I handed the entire classic 10,000 t/y ethanol-water sieve-tray distillation column course design over to AI. Here is the completed, defense-ready engineering package — mass balance, tray stepping, diameter/height sizing, heat duties, ¥2.295M/yr utility bill, and the sensitivity tornado chart — plus the three critical stops I made along the way.
cover: /posts/gemini-distillation-error-analysis/01_distillation_cover.jpg
tags: [Chemical Engineering, Distillation Column, AI Full-Project Delivery, McCabe-Thiele, Claude Science, Process Design]
featured: true
authors: [克劳德大王]
venue: 2026 Engineering AI Full-Project Showcase
links: [All Field Notes|/en/blog/, ChatGPT Plus Official Top-up|https://www.16688.com.cn/goods/G82116916, Gemini Pro iOS Dedicated|https://www.16688.com.cn/goods/G69445694, Claude King · Hall 1|https://www.16688.com.cn/shop/CLAUDEKING-NO1]
---

For decades, the classic chemical engineering undergraduate capstone — designing a **10,000 t/y continuous ethanol-water sieve-tray distillation column** — meant three straight weeks of sleepless nights: copying tables out of Perry's Handbook, stepping staircases by hand on millimeter graph paper, fighting flooding correlations, closing heat duties at 3 a.m., and binding a 40-page design report.

This time, I did not ask AI to polish my grammar or explain a textbook formula. **I handed it the entire project specification and came back with a complete, defense-ready engineering package — closed all the way from raw feed composition to an annual ¥2.295M utility bill.**

![Watercolor editorial illustration of a glass-and-copper distillation column](/posts/gemini-distillation-error-analysis/01_distillation_cover.jpg)

*Figure 1 · An entire 14.75-meter industrial sieve-tray column, taken from raw VLE data to annual steam economics in one unified AI-delivered package.*

No tutorial. No prompt templates. No code dumps. Standing at the finish line, I just want to lay the finished deliverable on the table and show what happens when AI takes on an **entire flagship engineering project**.

## 1. The Finished Deliverable on the Table: Every Number Closed

If you opened slide one of a thesis defense with this single summary table for a **10,000 t/y, 101.3 kPa, 8,000 h/yr ethanol-water sieve-tray column**, any chemical engineering professor would know within three seconds that every figure checks out:

| Design Block | Completed Engineering Result | Sanity Check |
| :--- | :--- | :--- |
| **Material Balance** | Feed **`4,719.4 kg/h`** (25 wt%) → Top **`1,250.0 kg/h`** (93.0 wt%) + Bottoms **`3,469.4 kg/h`** (0.5 wt%) | **`98.53%`** ethanol recovery, fully closed |
| **Reflux & Ideal Stages** | `R_min = 0.873`, design **`R = 1.57`** (`1.8 × R_min`), **`NT = 12.64`** (incl. reboiler) | Squarely inside the classic `1.5–2.0 × R_min` band |
| **Actual Trays & Feed** | Overall efficiency `Eo = 45%` → **`26` actual sieve trays**, feed at tray **`18`** | Textbook ethanol-water range (`30%–50%`) |
| **Shell Geometry** | Calc ID `0.803 m` → **standard `0.90 m` ID**, spacing `0.45 m`, **height `14.75 m`** | **`57.3%`** of flooding (`1.11 m/s`), safe margin |
| **Heat Duties & Utilities** | Condenser **`835.9 kW`** (`71.9 t/h` CW), Reboiler **`873.6 kW`** (`1.454 t/h` steam) | **Annual utility cost `¥2.295M/yr`** (91% steam) |

![Real dual-column university distillation lab rig](/posts/gemini-distillation-error-analysis/02_real_lab_column.jpg)

*Figure 2 · A real dual-column teaching distillation rig — scaled straight up into the 14.75-meter industrial tower above.*

## 2. Two Charts That Shut Down the Toughest Defense Questions

The two classic questions that sink capstone defenses are: *"Why `1.8 × R_min` instead of `1.2` or `3.0`?"* and *"What happens if the client demands one extra percent of top purity?"*

Nobody doing this by hand dares re-solve the entire tower ten times. In the delivered package, both answers were already sitting in plain sight:

![Computed McCabe-Thiele diagram for the 10,000 t/y ethanol-water column](/posts/gemini-distillation-error-analysis/03_real_mccabe_thiele_computed.png)

*Figure 3 · Full McCabe-Thiele solution built directly from 17 Perry/NIST 101.3 kPa VLE points (`xF = 0.115`, `xD = 0.839`, `R = 1.57` → 26 actual trays, feed at tray 18).*

![Sensitivity tornado chart on actual tray count](/posts/gemini-distillation-error-analysis/04_error_sensitivity_tornado.png)

*Figure 4 · Single-factor full re-solves (baseline `26` trays): pushing top purity from `91.5` to `94.0 wt%` explodes the column from `20` to **`45` actual trays (25-tray swing)** — over **8×** larger than feed swings.*

| Reflux Scenario | Trays / Height | Std ID | Reboiler Duty `Qb` | Annual Utility Bill | Decision |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`1.2 × R_min`** (`R=1.05`) | `40` / **`21.05 m`** | `0.80 m` | `695.7 kW` | **`¥1.828M/yr`** | Excessively tall shell & steel capex |
| **`1.8 × R_min`** (`R=1.57`) | **`26` / `14.75 m`** | **`0.90 m`** | **`873.6 kW`** | **`¥2.295M/yr`** | **Selected sweet spot** |
| **`3.0 × R_min`** (`R=2.62`) | `20` / `12.05 m` | `1.00 m` | `1,229.5 kW` | **`¥3.230M/yr`** | Saves `2.7 m` shell, burns **`+¥935k/yr`** steam forever |

## 3. The Only Thing I Actually Did: Three Critical Stops

Just like handing a full Huawei Cup modeling competition to AI and walking away with a National 2nd Prize, delivering this entire column did not depend on typing faster — it depended on catching three critical drifts:

1. **Blocked an ideal-curve extrapolation past the azeotrope.** Early fits smoothed straight past the `78.15 ℃`, `x = 0.894` pinch wall. Locking back to Perry/NIST experimental VLE points immediately surfaced the real `20 → 45` tray cliff.
2. **Caught a volumetric vs. mass ratio swap in Fair's flooding factor.** `FLV` first came back suspiciously near zero. Fixing it back to mass ratio snapped `FLV = 0.0259`, `D = 0.90 m`, and `57.3%` flooding straight into textbook territory.
3. **Refused a single-point design without the cost trade-off.** I sent the first draft back until it laid out the entire `1.2–3.0 × R_min` sweep with real steam bills — surfacing the `¥935k/yr` annual penalty that seals the defense.

## 4. Beyond the Classroom: 2026 Industry Benchmarks

| Discipline | Verified 2026 Full-Project Capability | What It Replaced |
| :--- | :--- | :--- |
| **Analytical Chemistry (NMR/LC-MS)** | Raw spectra → purity **`96.4%`** vs lab **`96.33%`** in 20 min (Anthropic) | Hours of manual peak integration |
| **Protein Engineering** | Claude × Adaptyv Bio: **`14/15` targets hit**, **`22%–35%`** wet-lab rate | Multi-round blind screening cycles |
| **Life Sciences** | Claude Science workbench sped UCSF glioma analysis by **`10×`** | Fragmented manual pipeline handoffs |
| **Process Engineering (Aspen)** | Automated `RadFrac` + heat-pump retrofits cutting distillation CO2 up to **`98%`** | Manual GUI parameter tweaking |

Standing in front of a finished 14.75-meter industrial tower design, the old rulebook is unmistakably over. Engineering education spent thirty years turning students into fast human spreadsheets. Today, AI can deliver the entire spreadsheet, the plots, and the cost bill in one pass — **leaving humans to do the only job that matters: act as the chief engineer who spots the flaw, calls the stop, and signs the drawing.**

*Looking for a reliable workspace running Claude Code, Codex, and Gemini side by side? Explore official options at **[Claude King · Hall 1](https://www.16688.com.cn/shop/CLAUDEKING-NO1)** ([ChatGPT Plus Official](https://www.16688.com.cn/goods/G82116916) · [Gemini Pro iOS](https://www.16688.com.cn/goods/G69445694) · [Dual-ISP Residential IP](https://www.16688.com.cn/goods/G67600937)). Also read [Huawei Cup National 2nd Prize](/en/blog/claude-huawei-math-modeling/) and [Kaggle Bronze Pipeline](/en/blog/claude-kaggle-bronze/).*
