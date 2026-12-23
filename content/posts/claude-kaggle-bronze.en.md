---
title: Reaching Kaggle Bronze in 3 Days With Claude: Medals Come From Data Pipelines, Not Bigger Models
date: 2026-12-22
category: Competitions
summary: On a 569 GB knee MRI benchmark with noisy 9-language reports, single-variable validation on an 11% dev split and overnight Claude CLI runs pushed our public AUC from 0.701 to 0.921 (Rank 106 / 1976, Top 10% Bronze).
cover: /art/research-parallel-train.jpg
tags: [Claude, Kaggle, Data Pipelines, AI Workflows]
featured: true
authors: [Claude King]
venue: Kaggle RSNA 2026 · Top 10% Bronze Zone
links: [Claude King · No. 1 Shop|https://www.16688.com.cn/shop/CLAUDEKING-NO1, 51CTO Original (ZH)|https://blog.51cto.com/u_17736764/15200262]
---

At 1:00 AM I handed off the experiment spec to Claude. At 8:00 AM my inbox held 12 Kaggle notifications—6 cloud GPU notebooks completed back-to-back overnight. Over three days on a **569 GB medical imaging** benchmark, our public leaderboard climbed from 0.701 to **0.921 (Rank 106 / 1976, Top 10% Bronze zone)**.

![Twelve overnight Kaggle completion and badge emails from 01:10 to 08:14](/posts/claude-kaggle-bronze/01_overnight_kaggle_emails.png)

*Figure 1 · Real inbox trail from 01:10 to 08:14 while Claude orchestrated 6 consecutive cloud notebook runs.*

## 1. Why Scaling Backbones Could Not Win This Task

RSNA 2026 Knee MRI evaluates 12-class macro ROC-AUC under hard data bottlenecks:

- **569 GB offline constraint**: Full DICOM volumes cannot live locally; inference must finish offline within 9 hours on dual T4 GPUs.
- **1.3% gold labels**: Only **58 of 4,407** training exams carry expert labels; the rest come from noisy free-text reports in 9 languages, and test data provides no reports at all.
- **Disordered spatial geometry**: Filename slice order is scrambled across scanners, fields of view vary, and left/right knees are mirrored.

## 2. Two Parallel Data Pipelines Behind the Jump

Instead of tuning architectures blindly, I kept the specification sharp and ran all cleaning, ablations, and overnight submits through a continuous Claude CLI setup (environment available at [Claude King · No. 1 Shop](https://www.16688.com.cn/shop/CLAUDEKING-NO1)):

![Dual data pipeline architecture for 569 GB MRI volumes and multilingual reports](/posts/claude-kaggle-bronze/02_data_pipeline_architecture.png)

*Figure 2 · Pipeline A fixes noisy supervision from 9-language reports; Pipeline B fixes physical spatial alignment.*

| Input Given to Claude | Required Deliverable |
| :--- | :--- |
| Competition constraints (569 GB, 9h T4 cap, 12-class macro AUC) | Scoped execution roadmap |
| Raw metadata, 58 gold exams, failure-case hypotheses | Bottleneck diagnosis (labels vs. imaging) |
| 11% dev-split single-variable ablation protocol | Delta-AUC ledger and reproducible submissions |

- **Pipeline A — LLM soft-probability labels (+0.118 single step)**: Replacing regex/translation extraction (F1 0.599) with native-language LLM reading and soft probabilities for silent findings boosted public AUC by **+0.118** without touching the vision encoder.
- **Pipeline B — Physical MRI alignment (+0.095 cumulative)**: DICOM physical coordinate slice selection (+0.042), left/right knee mirror normalization (+0.024), 2.5D 3-slice channels (+0.019), and millimeter-scale cropping (+0.010).

## 3. Single-Variable Evidence Over Architecture Hype

![Single-variable ablation gains comparing data cleaning vs 4x larger encoder](/posts/claude-kaggle-bronze/03_data_gains_ablation.png)

*Figure 3 · Every top gain came from data & label engineering; 4× encoder scaling added only +0.0011 and was immediately cut.*

## 4. Three-Day Trajectory Into Bronze

![Public leaderboard progression from 0.701 to 0.921 across five milestones](/posts/claude-kaggle-bronze/04_iteration_curve.png)

*Figure 4 · Step-by-step jump from 0.701 to 0.921 (Rank 106 / 1976).*

| Milestone | Key Decision | Public AUC | Rank |
| :--- | :--- | :---: | :---: |
| Baseline (v1) | End-to-end cloud submission pipeline verified | 0.701 | #1461 |
| Scaling model (v2) | Higher resolution & larger backbone (+0.018 only — stopped) | 0.719 | #1450 |
| Report label rebuild (v3) | Vision untouched; native LLM soft-probability labels | 0.837 | #1144 |
| Community benchmark | Matched strong ensemble baseline | 0.920 | #217 |
| Per-label selective blend | Weighted only the 6 weak classes where our pipeline led | **0.921** | **#106 / 1976 (Bronze)** |

## Takeaway

Translate messy data pain points into concrete specs, filter every hypothesis on an 11% single-variable dev split, and let Claude compress weeks of trial-and-error into overnight runs.
