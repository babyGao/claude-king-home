---
title: "Shipping a Production-Ready Malatang Brand With AI: 4.2m Shopfront VI, Print Menu, and Working Mini-App"
date: 2026-12-29
category: Design & Product Lab
summary: "Portfolio reviewers skip AI posters detached from real dimensions. Using a campus malatang shop as a live brief, here is how one brand-tokens.json drives a 4.2m shopfront sign, A3 print menu, and tappable ordering mini-app—complete with automated mobile UI checks."
cover: /posts/gpt-malatang-brand-design-pipeline/01_malatang_design_cover.jpg
tags: [Restaurant Branding, Malatang, Mini-App Prototype, Portfolio, GPT, Codex, Visual Design, Print Specs]
featured: true
authors: [Claude King]
venue: Campus Design & Full-Stack Portfolio Lab
links: [ChatGPT Plus Direct Top-Up|http://47.84.241.104/sku/G82116916, Gemini Pro iOS Top-Up|https://www.16688.com.cn/goods/G69445694, Dual-ISP Static Residential IP|http://47.84.241.104/sku/residential-ip, Claude King No. 1 Shop|https://www.16688.com.cn/shop/CLAUDEKING-NO1]
---

Walk out the campus gate at 10:30 PM after evening study, and the faded red-and-yellow malatang lightbox across the street is still humming. Its warped acrylic panel sits wedged between a braised-chicken shop and a rice-noodle stall. From ten meters away, the whole strip blurs into a single shout of yellow strokes on red plastic.

Design, interaction, and marketing students love picking street-corner eateries for class projects and portfolios. Reviewers close most of those decks after two slides—not because the renders look ugly, but because **concepts divorced from real physical dimensions and unit economics die the moment they leave a laptop screen.**

This notebook tracks one full rework from messy AI draft to shippable portfolio case: **v0** shows why prompting freely produces loud cliché imagery; **v1** locks down ticket pricing, a 4.2m street signboard, and A3 tri-fold print bleed; **v2** feeds a single `brand-tokens.json` into coding agents (Codex / Claude Code) to generate a genuinely tappable ordering prototype checked by headless Chromium; **v3** packs the whole pipeline into four crisp portfolio boards.

Zero frontend background required. Once you own the pricing logic, physical specs, and acceptance bars, handing off the interactive UI code, responsive layout audit, and token-synced deliverables to 2026 coding agents is fast and clean.

![Minimalist warm-paper editorial cover illustration for the malatang brand system](/posts/gpt-malatang-brand-design-pipeline/01_malatang_design_cover.jpg)

*Figure 1 · Editorial cover concept tying street-corner warmth to disciplined warm-paper, chili-red, and grid rules.*

## v0 Rough Cut: Let AI Improvise and You Get Neon Cliché

My first pass had zero guardrails—just the classic student prompt: "Design a trendy malatang restaurant outside a Chinese university, modern guochao style, give me shopfront and menu mockups."

What came back looked like a cyberpunk night market. Chinese characters blurred together under glowing edges. Worse, scaling the rendered facade back to real meters put the main lettering under 20 cm tall—illegible from across a two-lane street. The menu read like an editorial magazine spread where prices shrank to mouse print, useless during a lunch rush.

The root cause was simple: **without physical measurements or a pricing ceiling, an AI falls back on the loudest clichés in its training set.** "Guochao" triggers neon gold and red; "youthful" triggers random English stickers. If a piece is going to survive a sign fabricator, an offset printer, and a hungry student's thumb, you fix the numbers before touching a single image prompt.

## v1 Tightening the Reins: A ¥24 Bowl First, Then 4.2m Signage and 3mm Bleed

Designing restaurant visuals without knowing the target ticket price is like sketching a house with no budget. Industry trackers (Red Catering / Canyin Big Data) put China's malatang category around **¥148.8–149.0 billion** in 2024, led by chains like Yangguofu and Zhangliang (6,400–6,900+ stores each) averaging **¥25–27 per ticket** nationwide. Once delivery fees, packaging, or paid broths stack up in tier-1 cities, checks easily creep past ¥35–40—triggering real pushback on campus against "malatang price ambushes."

For our fictional campus corner shop ("Alley Bone-Broth Malatang"), I pinned the primary ticket band at **¥18–26**: no soaked-weight guesswork. Base bone broth stays free, specialty broths carry transparent add-ons (beef-tallow spicy +¥3, rich tomato +¥4), and popular toppings (fried tofu roll ¥4, shrimp paste ¥7, sliced beef ¥8) combine with a **¥3 off ¥25** nudge to hold repeat tickets comfortably around ¥22–26.

With the menu economics settled, the color palette practically chose itself from the bowl.

![Close-up real photograph of red-broth soup malatang](/posts/gpt-malatang-brand-design-pipeline/02_real_malatang_bowl.jpg)

*Figure 2 · Real overhead photo of red-broth malatang (Wikimedia Commons, CC BY-SA 4.0): glossy chili oil, sesame, kelp, and greens anchor the chili-red, warm-paper, and muted-scallion palette directly in the food.*

Next comes street context. Most student signage looks sharp on a blank white slide and vanishes on an actual block. Look at a real Beijing hutong eatery strip:

![Real street-level restaurant storefronts and vertical signboards in Beijing](/posts/gpt-malatang-brand-design-pipeline/03_real_street_shopfront.jpg)

*Figure 3 · Real restaurant facades in Fangzhuanchang Hutong, Beijing (Wikimedia Commons): saturated red horizontal fascia signs compete directly beside vertical malatang and hotpot blades. Adding another loud red-and-yellow box disappears straight into visual noise.*

So our fascia flips the script: **generous matte warm-paper white (`#F7F3EC`) breaks the visual clutter next door, reserving chili red (`#C8372D`) for the focal wordmark and crisp edge accents.** Physical specs lock in right away:

- **Signboard dimensions**: **4.2m wide × 1.2m tall** (5.04 m²), mounted **2.5–3.0m** above the sidewalk.
- **Safe margins**: **15–20 cm** top/bottom (keeping core typography inside 80–90 cm height) and **20–30 cm** left/right.
- **Legibility vs. viewing distance**: Outdoor signmakers use a reliable baseline of **1 cm letter height per 1 m viewing distance** (moving-traffic rule of thumb `D = H × 300–350`). For pedestrians reading from **15–25m** across the street, primary characters sit at **40 cm**; secondary category copy ("Slow-Simmered Broth · Clear Pricing") stays at **12–15 cm** for 10m approaches. Backlit acrylic letters need looser kerning so nighttime halation never fuses dense strokes together.

The takeaway menu follows offset-press rules for an **A3 tri-fold**, never an RGB screen export:

| Prepress Item | Spec | Watch-Out |
| :--- | :--- | :--- |
| Finished flat size | **420 × 297 mm** | Standard landscape A3 |
| Bleed canvas | **426 × 303 mm** | Add **3 mm** bleed on all four edges |
| Asymmetric fold panels | **138 / 140 / 142 mm** | Inner flap runs **2 mm** narrower so it folds flat without buckling (confirm die-line with printer) |
| Color & resolution | **CMYK** · **300 DPI** | Body black text uses single-ink `C0 M0 Y0 K100` to avoid four-color registration blur |
| Paper & finish | **250–300g matte art + matte lamination** | Score before folding to prevent cracking; matte film drops visual brightness/saturation ~**10%**, so lift tones before proofing |
| Handoff format | **PDF/X-1a** · **outlined fonts** | Keep prices and body text **5–8 mm** clear of trims and creases |

Here is where student portfolios usually fracture into three disconnected aesthetics: AI draws the sign, Photoshop handles the menu, and a separate template powers the phone mockup. **One single source of truth—`brand-tokens.json`—eliminates that drift** by storing palette, physical print sizes, touch ergonomics, and pricing rules together:

```json
{
  "brand": {
    "name": "Alley Bone-Broth Malatang",
    "priceBandCNY": [18, 26],
    "promo": { "threshold": 25, "discount": 3 }
  },
  "color": {
    "paper": "#F7F3EC",
    "ink": "#242120",
    "chili": "#C8372D",
    "broth": "#E29D4A",
    "scallion": "#6D8563"
  },
  "touch": {
    "viewport": { "width": 390, "height": 844 },
    "minTargetPx": 44,
    "buttonRadiusPx": 10,
    "contrastAA": 4.5
  },
  "print": {
    "signboardM": { "width": 4.2, "height": 1.2, "safeMarginCm": 18 },
    "menuTriFoldMm": { "width": 420, "height": 297, "bleedMm": 3, "panels": [138, 140, 142] }
  },
  "pricing": {
    "broths": [
      { "id": "bone", "label": "Bone Broth", "extra": 0 },
      { "id": "spicy", "label": "Spicy Tallow", "extra": 3 },
      { "id": "tomato", "label": "Rich Tomato", "extra": 4 }
    ],
    "addons": [
      { "id": "tofu_roll", "label": "Tofu Roll (2)", "price": 4 },
      { "id": "beef", "label": "Sliced Beef", "price": 8 },
      { "id": "shrimp", "label": "Shrimp Paste", "price": 7 }
    ]
  }
}
```

## v2 Leaving Static Mockups Behind: A Working Mini-App + Automated UI Audit

Dropping static posters inside an iPhone bezel fools zero design reviewers. Hand `brand-tokens.json` directly to a coding agent (Codex or Claude Code) instead, and ask for a live, tappable H5/mini-app prototype tuned to a **390×844** mobile viewport (iPhone 13/14/16 logical size):

![Editorial concept illustration connecting street lightbox, tri-fold menu, and mobile pill button](/posts/gpt-malatang-brand-design-pipeline/04_design_system_editorial.jpg)

*Figure 4 · Shared color, proportion, and button DNA flowing from street lightbox to tri-fold menu to mobile ordering interface.*

1. **Broth-first selection**: switching from free bone broth to spicy tallow or tomato updates the total immediately.
2. **Live discount meter**: a sticky checkout bar tracks remaining spend toward **¥3 off ¥25**, switching state when unlocked and using `tabular-nums` so digits never jitter.
3. **Empty-order guard & itemized receipt**: submit stays disabled until a base bowl is chosen, and checkout breaks down every add-on transparently.

Do not trust your eyes alone to inspect AI-generated UI. Run a short Playwright pass against the `390×844` viewport to catch horizontal overflow and undersized hit targets automatically:

```js
// Automated mobile sanity check at 390x844
const report = await page.evaluate(() => {
  const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
  const smallTargets = [...document.querySelectorAll('button, a, [role="button"]')]
    .map(el => ({ text: el.innerText.trim(), r: el.getBoundingClientRect() }))
    .filter(x => x.r.width > 0 && (x.r.width < 44 || x.r.height < 44));
  return { overflow, smallTargetsCount: smallTargets.length, smallTargets };
});
console.log(report);
```

Run the palette through **WCAG 2.1 AA** (≥ **4.5:1** for body copy, ≥ **3:1** for large display type) and you immediately catch two classic traps students miss:

| Foreground / Background | Ratio | AA Check | Fix |
| :--- | :--- | :--- | :--- |
| Charcoal ink `#242120` / Warm paper `#F7F3EC` | **14.46:1** | Pass | Primary body and price copy |
| White `#FFFFFF` / Chili red `#C8372D` | **5.20:1** | Pass | Main CTA & discount badge |
| Warm paper `#F7F3EC` / Chili red `#C8372D` | **4.70:1** | Pass | Fascia sign & accent chips |
| Charcoal ink `#242120` / Broth amber `#E29D4A` | **6.97:1** | Pass | Warm recommendation tags |
| White `#FFFFFF` / Broth amber `#E29D4A` | **2.29:1** | **Fail** | Ban immediately—unreadable outdoors |
| White `#FFFFFF` / Scallion `#6D8563` | **4.05:1** | **Fail (-0.45)** | Decorative fill only, or darken swatch |

Cross-check tap ergonomics too: **Apple HIG calls for 44×44 pt**, **WeChat Mini Program guidelines recommend 44×44 px (88×88 rpx on a 750 canvas)**, and **Material Design specifies 48×48 dp**. Visually crisp `24px` `+`/`-` icons stay slender while transparent outer `padding` expands their hit area cleanly to `44×44px`.

## v3 Portfolio Binding Notes: Four Boards Beat a Grid of Ten Pretty Renders

Skip the ten-tile gallery of isolated posters. Reviewers spend seconds per slide—structure the deck in **four sharp boards**:

1. **Board 1 · Street context & ticket math**: real street photo next to three numbers (¥18–26 band, explicit broth add-ons, ¥3 off ¥25).
2. **Board 2 · Real-world production proof**: `4.2m × 1.2m` elevation with `40cm` glyph callouts alongside the `426 × 303 mm` A3 die-line (`138 / 140 / 142 mm` panels).
3. **Board 3 · Live tap recording + QA ledger**: a 15-second clip tapping broths and crossing ¥25, paired with zero-overflow proof, `44px` hit-target checks, and the caught `2.29:1` contrast fail—reviewers love seeing real debugging over polished perfection.
4. **Board 4 · Reusable system handoff**: a clean diagram showing one `brand-tokens.json` driving SVG specs, menu copy, and interactive code.

The 20% only you can supply is standing across the street for twenty minutes to study neighbor signage, pricing honestly for budget-conscious students, and signing off on that ~10% matte-lamination color dip at press proof. Hand the repetitive SVG scaling, frontend state wiring, and headless mobile checks straight to your coding agent.

## Environment Notes

This workflow ran on ChatGPT / Codex paired with local Playwright checks (`390×844` mobile viewport) and multimodal vision review; see the tool links attached at the bottom of this page if you want to set up a matching stack.
