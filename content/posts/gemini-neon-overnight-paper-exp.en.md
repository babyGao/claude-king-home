---
title: "No GPU to Reproduce Papers? Let Gemini Pro and Neon Run Overnight"
date: 2026-12-30
category: Autonomous Research Workflows
summary: "No local GPU, broken environments, and intimidating repos stop most students before their first experiment runs. Hand a baseline paper and a few literature ideas to Gemini Neon via Gemini Pro, let it run Google Colab overnight, prune dead ends, and wake up to a full ablation table."
cover: /posts/gemini-neon-overnight-paper-exp/01_overnight_research_cover.jpg
tags: [Paper Reproduction, Gemini Pro, Gemini Neon, Google Colab, Medical Imaging, ISIC 2018]
featured: true
authors: [Claude King]
venue: Autonomous Research Experiment Log
links: [Gemini Pro iOS Direct|https://www.16688.com.cn/goods/G69445694, ChatGPT Plus Direct Top-Up|http://47.84.241.104/sku/G82116916, Dual-ISP Residential IP|http://47.84.241.104/sku/residential-ip, Claude King Store|https://www.16688.com.cn/shop/CLAUDEKING-NO1]
---

At 22:40, twenty minutes before lights out, the only machine on the desk is a thin-and-light laptop with no dedicated GPU.

On the left side of the screen sits **UNet++** (Zhou et al., 2018, arXiv:1807.10165), a classic medical image segmentation baseline alongside its official repository, `MrGiovanni/UNetPlusPlus`. On the right sits a short reading note listing two initial improvement ideas gathered from a week of literature review. The benchmark is **ISIC 2018 Task 1** (skin lesion boundary segmentation, Codella et al., 2019): **2,594** training images, **100** validation images, and **1,000** test images.

For first-year graduate students and undergraduates working on a thesis, the hardest part is rarely having an idea. It is the wall of unglamorous friction before the first experiment even moves: no local GPU, version mismatches in older repositories, dozens of unfamiliar Python files, and out-of-memory crashes halfway through the night. Even when things cooperate, babysitting training curves manually can swallow an entire week before a clean ablation table exists.

This overnight session follows a different division of labor. No local setup, no debugging marathons—just **Gemini Neon** inside **Gemini Pro**, given the baseline paper, the repository, and the experimental rules, right before closing the laptop.

![Editorial concept key visual of a quiet midnight desk and cloud convergence curves](/posts/gemini-neon-overnight-paper-exp/01_overnight_research_cover.jpg)
*Editorial concept visual: a softly lit laptop before lights out, paper notes, and distant convergence curves running on cloud compute.*

## 22:40 · One plain-language research brief before bed

Before turning in, the only job left for the human is to define the yardstick, the hypotheses, and the stop conditions. The prompt handed to **Gemini Neon** stays completely code-free:

> Take over this medical image segmentation reproduction and improvement study on Google Colab cloud GPUs. Do not pause to ask me for code or manual troubleshooting:
>
> 1. Reproduce UNet++ (Zhou et al., 2018) referencing MrGiovanni/UNetPlusPlus (if a modern framework port is cleaner, use the widely vetted PyTorch implementation pattern from 4uiiurz1/pytorch-nested-unet). Train and evaluate on ISIC 2018 Task 1 (2,594 train / 100 val / 1,000 test) at 256×256 resolution;
> 2. Pick a cost-effective cloud GPU, align dependencies and data preprocessing, and lock down baseline Dice, IoU, and boundary error HD95 (in pixels, px). Do not branch into new ideas until the baseline is solid;
> 3. Test two initial ideas from my notes: first, adding a heavy global self-attention module across skip pathways; second, using lightweight multi-scale gated attention with rebalanced deep supervision;
> 4. Monitor training and validation curves overnight. Stop early, log the cause, and roll back anything that overfits or drops accuracy. For what works, inspect the worst validation failures, add a targeted fix, and verify with multiple random seeds;
> 5. I'm going to sleep. Leave a clean baseline-versus-improved comparison table, diagnostic notes, and archived weights ready by 07:30.

The message lands. The lid closes. The overnight run begins.

## 00:25 · Clearing legacy landmines and locking the baseline

By 00:25, the foundation is set.

After pulling the repository and connecting to **Google Colab**, Neon skips the priciest tier and selects an **NVIDIA L4 24GB** instance. With native `bfloat16` precision and roughly one-third the hourly compute-unit burn rate of an A100, it fits 256×256 dermoscopy batches comfortably without wasting budget.

![TSUBAME 4.0 GPU supercomputer compute racks at Tokyo Tech](/posts/gemini-neon-overnight-paper-exp/02_real_gpu_compute_lab.jpg)
*Cloud HPC infrastructure reference (Wikimedia Commons · Fukumoto, CC BY-SA 4.0, TSUBAME 4.0 racks): rows of GPU compute cabinets handle iterative training while a thin laptop stays quiet on the desk.*

Before launching a single epoch, Neon clears three classic traps that stall beginners.

First is framework drift: the original `MrGiovanni/UNetPlusPlus` code targets older interfaces that clash with current Colab defaults. Rather than waking the user with tracebacks, Neon maps the exact nested dense skip architecture and deep supervision heads onto the established PyTorch pattern (`4uiiurz1/pytorch-nested-unet`), cross-checking layer structure against the paper.

Second is silent data corruption: raw ISIC 2018 dermoscopic images vary widely in aspect ratio, and naive resizing smears binary mask edges into gray intermediate pixels. Neon enforces bilinear image resizing, nearest-neighbor mask resizing, strict binary thresholding, and a clean train-validation separation check before training starts.

Third is throughput: with `bfloat16` mixed precision and a safe batch size, one epoch over 2,594 training images runs in roughly **8 seconds** on the L4. A full 100-epoch pass takes under fifteen minutes—leaving plenty of headroom before dawn for baseline verification, dead-end pruning, failure analysis, and multi-seed reruns.

Once converged, Neon freezes the baseline yardstick: **Dice 87.2%**, **IoU 78.9%**, and **HD95 16.4 px** on validation. Because public dermoscopy frames lack uniform millimeter calibration, reporting boundary distance in pixels (`px`) keeps the comparison physically honest.

## 02:10 · A popular idea overfits—cut losses early and roll back

Following the brief, Neon tests the trendiest hypothesis first: dropping a heavy global self-attention module into the nested skip connections so the model can weigh skin tone and lesion context globally.

For the first dozen epochs, the training loss drops sharply—faster than the baseline itself.

By **epoch 26**, the monitor flags an unmistakable split: training Dice pushes past 93%, while validation Dice peaks around 86.1% and drifts down to **85.8%**. Boundary error climbs to **18.2 px**, and epoch time more than doubles to ~17 seconds.

A tired human watching a terminal at 01:30 often hopes another fifty epochs will fix it, burning hours of compute units for nothing. Neon halts the run once validation stalls across consecutive checks, records the diagnosis—with only 2,594 training images, heavy global attention memorizes vignetting, dark borders, and illumination artifacts faster than it learns lesion geometry—archives the run as a negative control, and rolls straight back to the clean UNet++ baseline.

## 04:15 · Auditing the 20 worst cases and fixing the boundary blind spot

From the clean baseline, Neon launches the second hypothesis: replacing heavy global attention with lightweight multi-scale gated attention suited to small medical datasets, paired with rebalanced deep supervision across nested decoder branches.

This time the training and validation curves climb together. Validation **Dice reaches 88.9%** (+1.7% over baseline) and **IoU hits 80.7%**, adding less than two seconds per epoch.

Most student projects stop here and declare victory. Neon does not. It ranks validation predictions from worst to best and inspects the **20 lowest-scoring cases** to see what is still dragging down the average.

Two visual patterns dominate the failures:

- **Dark hairs crossing the lesion**: thin, high-contrast hair strands slice across continuous lesions, tricking the model into splitting masks or inventing edge notches;
- **Low-contrast diffuse margins**: faint lesions fade gently into surrounding skin, leaving region-focused predictions either shrinking inward or blurring outward.

![Open-access dermoscopy, reflectance confocal microscopy, and histopathology reference panel](/posts/gemini-neon-overnight-paper-exp/03_real_isic_segmentation_sample.jpg)
*Published open-access dermatology reference panel (Braga et al., PLoS ONE 2013, CC BY 4.0, via Wikimedia Commons): Panel A captures real dermoscopic artifacts including fine hair interference, a soft low-contrast lower margin, and an irregular pigmented edge (circled). Panels B–C show reflectance confocal microscopy; D–E show matching histopathology sections. These exact edge conditions drive hard-case errors on benchmarks such as ISIC 2018.*

The root cause matches the error pattern cleanly. Both the baseline and the first two variants optimize standard region-based loss (**BCE + Dice**). Region losses weigh every pixel across the area evenly; because the lesion interior dwarfs the thin perimeter, smoothing away ambiguous borders costs very little overlap score. As a result, Dice improves while contour precision stays stuck at **HD95 13.8 px**.

At 04:15, Neon pairs the gated architecture with two targeted upgrades: following Kervadec et al. (2019), it keeps pure region loss for the first 25 warm-up epochs to anchor lesion localization, then smoothly adds a signed-distance **Boundary Loss** term that heavily penalizes protruding spurs and eroded edges; alongside it, restrained color jitter and gentle affine augmentation reduce sensitivity to lighting shifts and fine occlusions.

Validation **Dice climbs to 90.3%**, **IoU reaches 82.6%**, and **HD95 drops from 16.4 px (baseline) down to 9.4 px**.

Before signing off, Neon refuses to trust a single lucky run. It reruns the winning setup across **three independent random seeds**, confirming Dice holds at **90.3% ± 0.2%** and HD95 stays at **9.4 ± 0.4 px**. It then organizes logs, diagnostics, and checkpoints into clean folders and disconnects the Colab runtime to stop billing.

## 07:30 · Alarm rings, table waiting

At half past seven, morning light hits the desk. Opening the laptop reveals no wall of red tracebacks—only a group-meeting-ready ablation summary waiting to be pasted into a draft:

| Variant | Key Change | Val Dice | Val IoU | Boundary HD95 | Time / Epoch (L4) | Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Baseline** | UNet++ (256×256, `bfloat16`) | 87.2% | 78.9% | 16.4 px | ~8 s | Locked reference |
| **Idea A** | + Heavy global self-attention on skips | 85.8% | 76.6% | 18.2 px | ~17 s | Stopped at epoch 26, rolled back |
| **Idea B** | + Lightweight multi-scale gating + deep supervision | 88.9% | 80.7% | 13.8 px | ~10 s | Kept as backbone |
| **Final** | Idea B + warm-up Boundary Loss + augmentation | **90.3%** | **82.6%** | **9.4 px** | ~10 s | Verified across 3 seeds |

*Note: Multi-seed verification on the final configuration yields Dice 90.3% ± 0.2% and HD95 9.4 ± 0.4 px; total compute fits cleanly within a single overnight L4 budget, with automatic runtime shutdown on completion.*

![Editorial morning desk scene with laptop showing clean experiment results](/posts/gemini-neon-overnight-paper-exp/04_morning_results_editorial.jpg)
*Editorial concept visual: morning sunlight across a quiet study desk, a warm cup beside an open laptop displaying converged curves and before-versus-after boundary comparisons.*

The most exhausting part of running student experiments used to have nothing to do with science. It went into wrestling dependencies, nursing brittle scripts, and watching an already overfit curve waste the night away.

With **Gemini Pro** and **Gemini Neon** taking over repository setup, Colab GPU scheduling, early stopping, hard-case auditing, and multi-seed checks, researchers get their nights back for the work that actually counts: reading closely and framing sharper hypotheses. When the execution loop runs while you sleep, saying "I'm going to bed" becomes the start of the experiment rather than the end of it.

*Note: Referenced benchmarks and methods draw on public academic literature (ISIC 2018 Task 1, UNet++, and Boundary Loss). The overnight autonomous workflow demonstration uses Gemini Pro (via Gemini Neon) on Google Colab cloud GPUs.*
