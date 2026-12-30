---
title: "Winter Sun, Summer Shade: GPT Redesigns a University Classroom Facade"
date: 2026-12-30
category: Architecture & Spatial Design
summary: "A south-facing classroom demands winter sunlight at the back row and summer shade at the front. With zero code—just a Nanjing site brief and GB daylight targets—GPT reshapes the facade, renders solstice light studies, and builds an interactive sun-slider board."
cover: /posts/gpt-classroom-daylight-redesign/01_daylight_redesign_cover.jpg
tags: [Architecture Critique, Daylighting, Solar Shading, GPT, Light Shelf, University Building]
featured: true
authors: [Claude King]
venue: End-to-End Architectural Design & Visualization
links: [ChatGPT Plus Direct Top-Up|http://47.84.241.104/sku/G82116916, Gemini Pro iOS Direct|https://www.16688.com.cn/goods/G69445694, Dual-ISP Residential IP|http://47.84.241.104/sku/residential-ip, Claude King Store|https://www.16688.com.cn/shop/CLAUDEKING-NO1]
---

In architecture school critiques, a south-facing glass classroom is often the quickest room to fail questioning.

At solar noon on the Winter Solstice in Nanjing (32.06°N), the sun sits just 34.5° above the horizon, leaving rear desks cold and dim. Six months later, at Summer Solstice noon, it climbs to 81.4°, pouring harsh heat and glare onto the front three rows. Push the eaves out far enough to calm summer and you freeze the back of the room all winter. Pull them back for winter sun and students spend every warm afternoon behind drawn blinds.

Traditionally, shifting a single overhang depth meant unwinding the entire submission: rebuilding the 3D model, re-running daylight simulations, re-rendering matched winter and summer views, and re-laying an A1 critique board from scratch.

This workflow skips scripts and parametric software altogether. Given only a site latitude, room dimensions, and strict comfort targets, GPT traces Nanjing's solar geometry, reshapes the facade to resolve the seasonal conflict, renders same-camera solstice comparisons, and hands back an interactive sun-slider demo ready for the review jury.

![Editorial concept visual showing winter low-angle sunlight and summer high-angle shading on a classroom section](/posts/gpt-classroom-daylight-redesign/01_daylight_redesign_cover.jpg)
*Editorial concept visual: low winter rays enter high clerestory glazing to illuminate the back row, while high summer sun stops at the horizontal overhang.*

## A Design Brief Written in Plain Language

What separates an ordinary classroom from a luminous one is never software syntax—it is stating clearly how daylight should behave across the year. The entire opening prompt looks like this:

> Design the south facade of a university teaching block in Nanjing (32.06°N). Each standard classroom is 9.0 m wide and 7.8 m deep, with a 0.75 m desk plane. Meet GB 50033-2013 (Nanjing sits in Class IV light climate zone, K = 1.10, setting the classroom daylight factor floor at 3.3% and target illuminance at 450 lx) and GB 55016-2021 (mandatory side-lighting uniformity ≥ 0.5).
>
> Two hard goals: from equinox to equinox, keep direct beam glare off the front desks; on winter days, keep the rear seating bright and warm while keeping the projector wall readable at 15:00. Skip software tutorials. Pull Nanjing's real solar path, iterate shading geometries, resolve the winter-summer clash yourself, then deliver the revised building elevation, matched winter/summer lighting renders, an interactive web timeline where reviewers drag the sun hour, and a structured A1 critique board.

From that single brief, the entire engineering and visualization sequence unfolds autonomously.

![Modern building facade showing deep horizontal concrete slabs and vertical shading piers](/posts/gpt-classroom-daylight-redesign/02_real_facade_louvers.jpg)
*Real facade shading reference (photo: paulisson miura, Cuiabá, Brazil, Wikimedia Commons, CC BY 2.0): continuous horizontal slabs block high solar angles while recessed glazing and vertical piers temper oblique light.*

## First Course Correction: Catching the Uniform Louver Trap

Faced with a south-facing classroom, almost every student starts with the same instinct: a deep continuous overhang or dense horizontal louvers. GPT begins there too—a baseline window spanning 0.90 m to 3.50 m (2.60 m tall). To cut direct sun completely from the Equinox noon angle (57.9°) through summer, that overhang has to project 1.62 m outward.

Before asking the user a single question, GPT tests Nanjing's Winter Solstice noon sun (34.5°).

That 1.62 m slab casts a 1.12 m vertical shadow straight down the glass, cutting off **43%** of the window's effective height. Projected onto the 0.75 m desk plane, direct sunlight reaches only **2.38 m** inside—abandoning the remaining 5.4 m of rear seating to deep shadow. Swapping the overhang for tight horizontal louvers makes matters worse on overcast winter days by choking out diffuse skylight, pulling both rear illuminance and uniformity below code.

GPT discards uniform full-facade shading on the spot.

![Modern university library reading room in winter afternoon daylight](/posts/gpt-classroom-daylight-redesign/03_real_daylight_interior.jpg)
*University of Stuttgart Library reading room, February afternoon (photo: Stefan Drößler, Wikimedia Commons, CC BY 4.0): floor-to-ceiling glazing with adjustable horizontal blinds floods perimeter desks while brightness falls rapidly toward interior stacks—the exact depth gradient behind the 0.5 uniformity rule.*

## Second Redesign: Split Glazing and an 8° Tilted Light Shelf

Because one aperture cannot serve two opposing sun angles, GPT splits the south wall at 2.15 m above the floor into two optical zones:

| Facade Zone | Key Geometry | Summer Performance (81.4° noon / 69.9° late Aug) | Winter Performance (34.5° noon) |
| :--- | :--- | :--- | :--- |
| Lower view window | 0.90–2.15 m tall, 0.85 m exterior overhang | 55.8° cutoff shades eye-level glass from late March through September | Preserves outdoor views and balanced perimeter brightness |
| Upper clerestory | 2.30–3.75 m tall, slim 0.45 m top drip lip | Casts a 2.98 m shadow covering 100% of clerestory at solstice (85% in late Aug) | Lets low-angle winter sun pour unobstructed above eye level |
| 8° tilted light shelf | Matte high-reflectance plane at 2.15 m | Diffuses residual late-summer light onto the ceiling, away from eyes | Bounces beam axis flat (18.5°) straight toward the rear ceiling |

That subtle 8° inward tilt does the heavy lifting.

Standard drafting details usually draw light shelves dead flat. Running the reflection geometry, GPT finds a horizontal shelf bounces Winter Solstice noon light (34.5°) into the ceiling only **2.69 m** past the shelf—brightening rows that already have plenty of light. Tilting the matte top surface 8° inward flattens the reflected axis to 18.5° (34.5° − 2 × 8°), throwing the light patch across a 4.0 m high ceiling to **5.53 m** past the shelf—directly above the back desks at 6.5–7.5 m depth.

Paired with a gentle upward ceiling slope (rising from 3.75 m near the glass to 4.15 m at the back wall), the matte white finish softens winter intensity into even overhead daylight, lifting classroom uniformity cleanly past 0.5.

## Third Catch: Afternoon West-Oblique Glare at 15:00

On a pure north-south section, the job would look finished. Sweeping Nanjing's hourly sun path from 08:00 to 17:00 exposes a blind spot static sections miss.

At 15:00 solar time on the Summer Solstice, solar altitude drops to 49.5° while azimuth swings to **269.4°**—almost due west. On Equinox afternoons at 15:00, the sun sits 62.0° west of south at 36.8° altitude. Flat south overhangs offer virtually no sideways shield against that angle, letting a diagonal strip of glare cut straight onto the front corner and wash out the projection screen.

Without waiting for critique feedback, GPT introduces slightly angled vertical fins across the western bays, tapering their depth toward the center. Afternoon oblique glare disappears while winter's low southeastern morning rays (19.8° altitude at 09:00) and midday southern cone stay completely open.

![Concept render contrasting winter solstice deep daylight and summer solstice shaded facade](/posts/gpt-classroom-daylight-redesign/04_solstice_section_editorial.jpg)
*Final concept rendering: matched south-facing classroom sections showing 34.5° winter light bounced deep across the sloped ceiling via the 8° light shelf, alongside 81.4° summer sun stopped cleanly outside.*

## What Lands on the Critique Table

Instead of scattered sketches, the review package arrives unified from a single geometric logic:

- **Reshaped building elevation**: layered horizontal planes, recessed clerestories, and graduated western fins turn passive solar physics into architectural rhythm.
- **Same-camera solstice lighting pairs**: matched Winter Solstice, Equinox, and Summer Solstice renders from 09:00 to 15:00 make seasonal performance immediately readable.
- **Interactive sun-timeline demo**: reviewers drag a single clock slider to watch sunlight glide smoothly across desks, floor tiles, and the sloped ceiling throughout the year.
- **Cohesive A1 critique board**: solar altitudes, GB 50033 / GB 55016 benchmarks, section ray diagrams, and final renders organized along one clean visual narrative.

Adjusting an overhang no longer costs three sleepless nights of remodeling and re-rendering. The architect's energy returns to the only question that truly matters: when sunlight enters a room, where should it fall?

*Workflow note: long-context multi-step spatial reasoning and cohesive visual delivery benefit from a stable international network setup and official model subscriptions (reference links available at the bottom of this page).*
