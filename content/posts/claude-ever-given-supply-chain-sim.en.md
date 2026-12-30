---
title: "The Canal Opened, the Cargo Didn't: Turning the Ever Given into a Classroom Simulation with Claude"
date: 2026-12-27
category: AI Field Notes
summary: "The Ever Given blocked the Suez Canal for only six days, yet North European ports wrestled with vessel bunching and blown schedules for months. Drawing on Lloyd's List, Allianz, and Sea-Intelligence data, here is how to turn the crisis into a three-role classroom simulation run by Claude."
cover: /posts/claude-ever-given-supply-chain-sim/01_ever_given_cover.jpg
tags: [Ever Given, Suez Canal, Supply Chain Resilience, Bunching Effect, Vessel Delay, Claude, Simulation]
featured: false
authors: [Claude King]
venue: Supply Chain Retrospectives & AI Classroom Simulation Notes
links: [ChatGPT Plus Direct Top-Up|http://47.84.241.104/sku/G82116916, Gemini Pro iOS Top-Up|https://www.16688.com.cn/goods/G69445694, Dual-ISP Static Residential IP|http://47.84.241.104/sku/residential-ip, Claude King No. 1 Shop|https://www.16688.com.cn/shop/CLAUDEKING-NO1]
---

Anyone who has sat through a supply-chain or logistics seminar knows how predictable case presentations get: ten student groups take the podium, and nine of them read the exact same Wikipedia summary aloud—"the *Ever Given* blocked the Suez Canal for six days in 2021 and held up USD 9.6 billion a day." Half the room scrolls through their phones while the professor quietly checks the clock.

For this resilience presentation, I scrapped the encyclopedia deck completely. **Zero simulation code, zero nights copy-pasting old maritime headlines: I fed the verified public data and class time limit into Claude and had it build an end-to-end "why opening the canal made ports worse" delay ledger, a three-role interactive tabletop game (carrier, port, manufacturer), and a 40-minute presentation plan that pulled the entire room back in.**

The hook woke everyone up in thirty seconds. The Suez Canal Authority cleared all **422 queued ships** in just **5 days**. Yet global schedule reliability collapsed from **78%–80%** before the pandemic to **35.8%** for full-year 2021—and the *Ever Given* itself did not reach Rotterdam until **July 29**. **What wrecked the entire summer was not the six days the channel stayed shut, but the pile-up everyone triggered the moment the gate swung open.**

![Minimalist warm newsprint editorial illustration of the Ever Given wedged across a canal with rippling container waves](/posts/claude-ever-given-supply-chain-sim/01_ever_given_cover.jpg)
*Editorial cover: a single vessel wedged in a narrow canal is only the opening domino; the real wave crashes once the gate lifts.*

## Act 1: The Only Step a Business Student Needs

Most students hesitate to turn a dry case into an interactive simulation because they assume it requires specialized modeling software or tangled spreadsheet macros.

It does not. Play game director and hand **Claude** just two inputs:

1. **The crisis and its verified benchmarks** (six-day grounding, 422 queued ships, Cape of Good Hope detour adding 3,000–3,500 nautical miles and 7–14 days);
2. **Hard anti-fairy-tale rules** (forbid "everyone communicates transparently and solves it," and lock a strict terminal capacity ceiling with hidden local ledgers).

Copy this **Universal Crisis Simulation Brief** for any supply-chain breakdown, procurement shock, or strategy class:

> Act as the referee and ledger engine for a 40-minute business-school simulation based on [Crisis Event] using these verified public figures: [paste core benchmarks].
>
> Build a ready-to-run, 3-round interactive classroom simulation under three strict rules:
> 1. **Information silos**: Create 3 interdependent roles (upstream carrier/supplier, middle hub/port, downstream factory/retailer). Each round, reveal only public headlines plus each team's private ledger—never spoil downstream congestion early.
> 2. **No perfect-cooperation ending**: Fix hub capacity so anchorage waits jump non-linearly above 85% utilization. Label historical benchmarks separately from simplified classroom scoring parameters.
> 3. **One numeric call per round**: After collecting each team's decision (diversion %, berth priority, order multiplier), print the updated schedule reliability, in-transit stock, yard utilization, and cost impact—closing with a one-slide system takeaway table.

One message turns you from a slide recycler into the host running a live boardroom exercise.

![NASA Landsat 8 satellite image showing ships backed up outside the Suez Canal on March 27, 2021](/posts/claude-ever-given-supply-chain-sim/02_real_ever_given_satellite.jpg)
*Landsat 8 satellite view on March 27, 2021 (NASA Earth Observatory, public domain): an eerily empty canal stretch behind hundreds of anchored vessels.*

## Act 2: The 4 Heavy Jobs Claude Builds Behind the Scenes

While generic decks repeat "how bad the jam looked," **Claude** uses the brief above to assemble the four pieces that earn top marks:

1. **Reframing a 6-day news clip into a full-season ledger**: Grounded on March 23, 2021 and refloated March 29, the blockage held up roughly **USD 9.6 billion/day** in trade (Lloyd's List). Yet clearing 422 ships in five days did not stop the damage: Sea-Intelligence recorded full-year 2021 reliability sliding to **35.8%** (average late delay **6.86 days**), the Shanghai Containerized Freight Index crossed **3,000** in late May (lifting Asia–Europe spot rates past USD 4,600/TEU), and **General Average** kept the *Ever Given* detained for **106 days** while claims settled.
2. **Turning queueing theory into the vivid Bunching Effect**: Instead of reciting textbook definitions, Claude frames the surge cleanly—weeks of staggered weekly arrivals cleared all at once and collided with carriers rerouting around the Cape of Good Hope (+3,000–3,500 nm, +7–14 days). Together they slammed Rotterdam, Antwerp, and Hamburg, pushing yard utilization past **80%–90%** and trapping empty containers in Europe.
3. **Writing three conflicting local ledgers across three rounds**: Claude prepares isolated sheets for **Ocean Carrier Dispatch** (queue or divert), **Rotterdam Terminal Ops** (berth priority and blank sailings), and **European Manufacturer** (14 days of safety stock—order normal or double up) across `T+2 days`, `T+7 days`, and `T+21 days`, specifically catching the Round 2 "false all-clear" trap.
4. **Curing AI's polite-ending habit**: With capacity caps enforced, Round 3 proves on screen that every team made a locally rational decision on paper—and together those sensible moves jammed the harbor for months.

![Real photograph of gantry cranes and container yards at APM Terminal Maasvlakte in Rotterdam](/posts/claude-ever-given-supply-chain-sim/03_real_container_port_congestion.jpg)
*APM Terminal Maasvlakte in Rotterdam (Wikimedia Commons): berth turnaround depends on cranes, yard space, and inland evacuation moving together.*

## Act 3: Encyclopedia Slides vs. Live Tabletop Simulation

| Dimension | Standard Encyclopedia Deck | Claude Three-Role Simulation |
| :--- | :--- | :--- |
| **Opening Hook** | Recites "blocked 6 days, USD 9.6B/day"—room tunes out | Asks "cleared in 5 days, so why July 29?"—room locks in |
| **Data Depth** | Scattered news screenshots, vague claims | Linked chain: **422 ships, 35.8% reliability, SCFI > 3,000** |
| **Core Insight** | Reads the bullwhip-effect definition off a slide | Students trigger **bunching + 106-day General Average lag** live |
| **Room Engagement** | 15-minute monologue, zero interaction | Three teams call decisions live; ledger updates on screen |
| **Grading Impact** | Blends in with every other summary deck | Clear fact-vs-assumption rigor plus memorable execution |

![Editorial concept illustration showing a wave of ships surging out of an open canal lock into a narrow congested harbor](/posts/claude-ever-given-supply-chain-sim/04_bunching_effect_editorial.jpg)
*Editorial visual: reopening the canal simply pushed a desert traffic jam straight toward the harbor entrance.*

## 3 High-Scoring Habits for Any Case Study Presentation

Whether your course covers logistics, operations, strategy, or procurement, keep these three moves ready:

1. **Present what happened after the headlines stopped**: Everyone covers the six-day blockage; spotlighting Day 7 through Month 4 sets your angle apart instantly.
2. **Let the class trigger the failure once instead of memorizing ten slides**: Three siloed roles plus one hard capacity ceiling teach systemic risk faster than any bullet list.
3. **Keep verified history separate from simulation rules**: Have Claude tag real public benchmarks (reliability, detour days, General Average) apart from simplified classroom scoring so your rigor stands up to any faculty question.

*Note: Real figures cite Lloyd's List, Allianz/Euler Hermes, Sea-Intelligence, and public maritime records (2021 disruptions also compounded post-pandemic demand and Yantian port slowdowns). See the resource links below for long-context simulation setup options.*
