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

On March 29, 2021, the Suez Canal reopened and the headlines quickly moved on.

Buried in the follow-ups was a much stranger ending. The *Ever Given*—the container ship that caused the traffic jam—did not berth in Rotterdam until **July 29**, nearly five months after sailing out of China on March 4, and reached Felixstowe on August 8. More tellingly, even the vessels Egypt never impounded could not keep Europe running on time. The Suez Canal Authority cleared the entire canal backlog in five days. Yet port congestion, stranded empty boxes, and broken sailing schedules dragged on for months.

Most supply-chain courses treat the *Ever Given* as a six-day freak accident. The real lesson starts on Day 7, after the dredging tugs leave: **once a bottleneck gate swings open and hundreds of staggered mega-ships surge toward the same handful of terminals at once, the queueing collapse has only just begun.**

![Minimalist warm newsprint editorial illustration of the Ever Given wedged across a canal with rippling container waves](/posts/claude-ever-given-supply-chain-sim/01_ever_given_cover.jpg)

*Figure 1 · One ship wedged across a narrow ribbon of water, and the cascading wave it sent behind it.*

## 1. The Six-Day Ledger: How One Vessel Held Up 12% of Global Trade

Start with the verified record. At 07:40 EET (05:40 UTC) on March 23, 2021, sandstorm gusts reached up to 40 knots (about 74 km/h). The *Ever Given*—400 meters long, 58.8 meters wide, rated at 20,124 TEU with roughly 18,300 containers aboard—slammed diagonally into the narrow single-lane southern stretch of the canal.

Roughly **12%** of global trade passes through Suez. Those six days produced two widely cited cost estimates:

| Metric | Published Record / Estimate | Source |
| :--- | :--- | :--- |
| Blockage window | March 23, 2021 (07:40 EET) – March 29 (6 days) | Public maritime records / SCA |
| Daily cargo delayed | ~$9.6B/day (~$5.1B westbound, ~$4.5B eastbound) | Lloyd's List |
| Weekly trade cost | $6B–$10B/week; -0.2 to -0.4 pts annual trade growth | Allianz / Euler Hermes |
| Queue at reopening | 422 ships (roughly 369 tracked near March 27) | Suez Canal Authority / trackers |
| Backlog clearance time | 5 days (cleared April 3, 2021) | Suez Canal Authority |
| Cape of Good Hope detour | ~3,000–3,500 extra nautical miles; 7–14 extra days | Asia–North Europe routing estimate |

From orbit, the jam looked like an expressway pinched to zero. On March 27, NASA's Landsat 8 Operational Land Imager captured the Gulf of Suez crowded with anchored hulls while the canal channel behind the blockage sat eerily empty.

![NASA Landsat 8 satellite image showing ships backed up outside the Suez Canal on March 27, 2021](/posts/claude-ever-given-supply-chain-sim/02_real_ever_given_satellite.jpg)

*Figure 2 · Backed-up vessels awaiting transit in the Gulf of Suez on March 27, 2021 (NASA Earth Observatory, public domain).*

Looking only at "5 days to clear the backlog," it is easy to assume Europe simply received its cargo a week late.

## 2. Why Day 7 Was Worse: Bunching, Baseline Fragility, and General Average

Three mechanisms stretched a six-day obstruction into a season-long tangle.

### The bunching effect hits North Europe

Container networks rely on spaced weekly arrivals so deepwater berths, gantry cranes, and inland rail and barges can digest steady flows. When the canal cleared all 422 queued ships by April 3, weeks of staggered arrivals collapsed into the same tight sailing window. At the same time, carriers that had rerouted around the Cape of Good Hope—adding 3,000–3,500 nautical miles and 7–14 extra days—began converging on Rotterdam, Antwerp, and Hamburg right alongside the Suez wave.

![Editorial concept illustration showing a wave of ships surging out of an open canal lock into a narrow congested harbor](/posts/claude-ever-given-supply-chain-sim/04_bunching_effect_editorial.jpg)

*Figure 3 · Opening the gate simply moved the queue from the desert canal to the harbor entrance.*

Once terminal yards climbed past 80%–90% utilization, every downstream step slowed together. Import boxes lingered on the docks because inland haulage could not pull them away fast enough; cranes lost open stack space to discharge new ships; vessels waited days to over a week at anchorage; and empty boxes stayed trapped in Europe instead of turning back toward Asian factories.

![Real photograph of gantry cranes and container yards at APM Terminal Maasvlakte in Rotterdam](/posts/claude-ever-given-supply-chain-sim/03_real_container_port_congestion.jpg)

*Figure 4 · APM Terminal Maasvlakte in the Port of Rotterdam: vessel turnaround depends on cranes, yard space, and inland evacuation moving in lockstep (Wikimedia Commons).*

### Compounding an already fragile year

Cause and effect matter here. The *Ever Given* did not break global shipping alone; it landed on top of post-pandemic demand spikes, container misallocation, and—two months later—COVID-19 disruptions that slowed Shenzhen's Yantian terminal in May 2021. Euler Hermes (Allianz) aptly called the grounding "the straw that broke the camel's back."

Two industry series show how the year unfolded:

- **Schedule reliability (Sea-Intelligence GLP)**: Against a pre-pandemic 2019 norm of **78%–80%**, global reliability sat at **40.4%** in March 2021 (6.16-day average late delay), **39.2%** in April (5.68 days), **38.7%–38.8%** in May (5.86 days), and ended full-year 2021 at **35.8%** with late vessels running **6.86 days** behind.
- **Spot freight rates (SCFI)**: The Shanghai Containerized Freight Index stood around 2,500–2,600 in late March, breached **3,000 for the first time** in late May as European bunching and Yantian overlapped, and lifted Asia–Europe spot rates from pre-pandemic norms near $1,000/TEU past $4,600/TEU (and toward $7,000/TEU later that summer).

### The legal tail: free canal, frozen cargo

For the 18,300 containers aboard the *Ever Given* itself, refloating on March 29 did not mean delivery. On April 1, owner Shoei Kisen Kaisha declared **General Average**, requiring cargo owners and insurers to post financial guarantees toward salvage costs before claiming their boxes. Egypt held the ship in the Great Bitter Lake for **106 days** amid claims that started at $916 million (later reduced publicly to $550 million) before a confidential July 7 settlement that included delivering a modern tugboat to the SCA.

## 3. Running It as a Three-Role Classroom Simulation with Claude

Reading slides about the bullwhip effect rarely sticks because the punchline sits at the bottom of the deck. Turning the *Ever Given* into a 40-minute tabletop simulation works better—provided you do not just hand Claude a report and ask it to improvise a dramatic story.

The cleaner pattern is to cast **Claude as a strict ledger and referee**: it releases public news feeds, hides each team's private numbers, tracks inventory in transit, and applies nonlinear congestion penalties while students make the actual calls.

### Three ledgers, three rounds

Keep historical benchmarks clearly separated from classroom-simplified scoring rules:

- **Team A · Ocean Carrier Dispatch**: Sees uncertain salvage reports between March 24 and 28. Decides whether to queue at Suez or divert around the Cape of Good Hope (+3,000–3,500 nm, +7–14 days).
- **Team B · Rotterdam Terminal Ops**: Runs fixed berth and yard limits (penalties kick in non-linearly above 85% utilization). Decides which alliances get priority and when to trigger blank sailings.
- **Team C · European Manufacturer**: Holds 14 days of safety stock and sees only noisy news flashes. Decides whether to order normally or double up to protect the production line.

| Round | In-Sim Clock | Public Signal (Fog of War) | Decision Tension | Underlying Mechanism |
| :--- | :--- | :--- | :--- | :--- |
| Round 1 | `T+2 days` (Mar 25) | Hull still stuck; salvage timeline unclear | Queue or divert? Expedite backup supply? | Uncertainty & sunk cost |
| Round 2 | `T+7 days` (Mar 30) | Canal reopens, but 422 queued hulls still at sea | Assume recovery or panic-order? Throttle berths? | False "all clear" signal |
| Round 3 | `T+21 days` (mid-Apr) | Freed Suez queue & diverted ships converge | Berths jam past 85%, empty boxes strand | Bunching & bullwhip lag |

### Constraint prompt for Claude

Unconstrained LLMs tend to write polite endings where everyone communicates transparently and gracefully staggers arrivals. To prevent a utopian essay, lock the simulation rules inside the prompt:

```text
You are the referee and ledger engine for a supply-chain classroom simulation based on the March 2021 Ever Given Suez Canal grounding.

[Hard Constraints]
1. Strict information silos: Each round, reveal only the public headline news and each team's private local ledger. Never spoil future terminal congestion.
2. No "perfect coordination" ending: Terminal berth and yard capacity are fixed. Above 85% utilization, every extra 10% load increases anchorage wait times non-linearly.
3. Fact vs. assumption boundary: Preserve exact 2021 benchmarks (6-day blockage, 422 queued ships, +3,000–3,500 nm / +7–14 day detour, General Average security). Label simplified classroom penalties and safety-stock days explicitly as [SIM PARAMS].

[Per-Round Format]
- Current simulation date + <=3-sentence public bulletin
- One numeric decision required from each of the 3 teams (diversion %, berth priority, order multiplier)
- After all 3 inputs arrive, print the ledger update: schedule reliability, in-transit stock, yard utilization, and cost delta.

Begin Round 1 (March 25, 2021 · T+2 days). Do not make decisions for the teams.
```

By the end of Round 3, no lecture slide is required to explain systemic fragility. Every group acted reasonably on its own sheet of paper—carriers avoided late penalties by routing away, terminals protected anchor accounts, and plants hedged against stockouts—and together those locally sensible moves turned a six-day pinch into a quarter-long logjam.

## Closing & Environment Notes

When the *Ever Given* finally discharged its first boxes in Rotterdam on July 29, 2021, the desert canal had already been flowing normally for four months. The physical channel took six days to clear; unwinding the chain reaction took the rest of the summer.

Multi-round simulations depend on keeping all three private ledgers inside one uninterrupted long-context session. For stable overseas access during class or prep, we pair clean [Dual-ISP Static Residential IPs](http://47.84.241.104/sku/residential-ip) (detailed in our [Claude Anti-Ban IP Guide](/en/blog/claude-antiban-residential-ip/)) with individual setups such as [ChatGPT Plus](http://47.84.241.104/sku/G82116916) and [Gemini Pro](https://www.16688.com.cn/goods/G69445694) archived via [Claude King · No. 1 Shop](https://www.16688.com.cn/shop/CLAUDEKING-NO1).

Further reading: [Big-3 Late 2026 Review](/en/blog/big3-models-2026-review/) · [Tibo's Christmas Reset Week](/en/blog/tibo-christmas-codex-big3-sprint/).
