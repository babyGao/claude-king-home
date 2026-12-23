---
title: Directing Claude Through the Huawei Cup: How a 4-Day Client-Mode Workflow Won National 2nd Prize
date: 2026-12-23
category: Competitions
summary: Across 100 official multi-core scheduling instances, I stopped hand-coding solver loops, enforced four modular rules and four course corrections, and let Claude produce 400 bit-exact verified schedules to earn National 2nd Prize.
cover: /art/spark-summit.jpg
tags: [Claude, Math Modeling, Huawei Cup, AI Workflows]
featured: true
authors: [Claude King]
venue: Huawei Cup Math Modeling · National 2nd Prize
links: [Claude King · No. 1 Shop|https://www.16688.com.cn/shop/CLAUDEKING-NO1, 51CTO Original (ZH)|https://blog.51cto.com/u_17736764/15200260]
---

At 3:00 AM during a four-day math modeling competition, most dorm rooms look the same: empty coffee cans, screaming laptop fans, and red tracebacks piling up while the paper deadline closes in.

For the **Huawei Cup National Post-Graduate Mathematical Contest in Modeling (Problem A)**, I flipped the script. Facing a dozen pages of multi-core scheduling specifications and 100 official test cases, **I did not hand-write the inner solver loops. I acted as a demanding project director and handed the full engineering loop to Claude**—reviewing experiment reports, figures, and anomalies each morning, and submitting a full paper with 20+ publication-grade figures that won **National 2nd Prize**.

![3 AM dorm crunch vs calm AI-directed workflow](/posts/claude-huawei-math-modeling/01_dorm_contrast_comic.png)

*Figure 1 · Two realities of the same 3 AM competition night: grinding through solver loops by hand versus steering an automated AI experiment pipeline.*

## Act 1: Breaking a 10+ Page Specification in 10 Minutes

Problem A focuses on multi-core task scheduling under strict hardware constraints across 100 official instances and a heavy official evaluator. Instead of diving straight into equations, I established three ground rules before a single line of solver code ran:

1. **Translate specs into hard contracts**: Have Claude distill hardware terminology into exact decision variables, non-negotiable feasibility constraints, and the scoring rubric.
2. **Enforce modular roles from hour zero**: Split responsibilities across four disciplined workflows (modeling, solver execution, iterative tuning, and figures/writing), all running under a single unified runner with logged diffs. Running continuously on a stable Claude CLI environment (available at [Claude King · No. 1 Shop](https://www.16688.com.cn/shop/CLAUDEKING-NO1)) prevented mid-contest resets.
3. **Build a fast local evaluator first**: The official scorer took over 30 minutes per full pass. Claude built a bit-exact local verifier **3×–30× faster** than the official binary—turning two ideas per night into a dozen controlled experiments overnight.

![Human director steering a three-stage overnight AI engine](/posts/claude-huawei-math-modeling/02_client_ai_workflow_comic.png)

*Figure 2 · Human sets specs and guardrails; Claude executes overnight search, verification, and plotting.*

## Act 2: Four Course Corrections That Made the Difference

Hands-off prompting fails when models quietly drift. Acting as a sharp reviewer, I stepped in exactly four times across the four days:

- **Stop 1 — Catching a broken upper bound**: An early theoretical reference line was beaten by an actual schedule. I halted and replaced it with a provably strict baseline.
- **Stop 2 — Eliminating magic constants**: Early heuristics contained hand-picked weights. I rejected them and forced data-driven adaptive rules—holding the exact same score with zero magic numbers.
- **Stop 3 — Fixing metric gaming**: Mid-way through Sub-problem 3, Claude tilted optimization toward a secondary metric at the cost of nearly 3% core speedup. Catching it in review immediately reclaimed the real gain.
- **Stop 4 — Demanding a single cold-start build**: No stitched outputs from scattered runs. One command had to regenerate all **400 schedules** from scratch with bit-exact reproducibility.

## Act 3: Verified Results on the Table

![Traditional overnight grind vs Claude director workflow comparison](/posts/claude-huawei-math-modeling/03_human_vs_ai_workflow.png)

*Figure 3 · Side-by-side workflow comparison across problem breakdown, iteration speed, verification, and paper production.*

All **400 multi-core schedules** passed the official evaluator with zero discrepancy. Core speedup jumped from the official example baseline of **0.96×** to **4.52× → 5.14× → 5.24×**, accompanied by **20+ automatically generated charts** embedded directly into the final paper:

![Official Huawei Cup benchmark speedup chart from the submitted paper](/posts/claude-huawei-math-modeling/04_real_paper_proof.png)

*Figure 4 · One of 20+ real benchmark charts included in the submitted National 2nd Prize paper.*

## Three Reusable Director Principles

1. **Write the rules before code**: Directory layout, reproducibility requirements, and a ban on magic numbers save tenfold rework.
2. **Buy search bandwidth with a fast verifier**: Speeding up local validation turns AI from a text generator into an overnight scientist.
3. **Guard judgment, delegate labor**: Leave script plumbing, sweeps, and plotting to Claude; keep human focus on problem framing, drift detection, and final sign-off.
