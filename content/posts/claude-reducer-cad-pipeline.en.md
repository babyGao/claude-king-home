---
title: "Gear Reducer Coursework: One Shaft Change Without Breaking Every Drawing via Claude Code"
date: 2026-12-29
category: Engineering Coursework
summary: "Bumping a reducer shaft diameter one size up breaks keys, bearings, end caps, CAD drawings, and a 40-page report at once. Here is a GB/T-verified 30→35 mm coupling ledger and a Claude Code pipeline uniting Python, CAD, docs, and verification gates."
cover: /posts/claude-reducer-cad-pipeline/01_reducer_pipeline_cover.jpg
tags: [Mechanical Design, Gear Reducer, SolidWorks, Claude Code, Parametric CAD, FreeCAD]
featured: true
authors: [Claude King]
venue: Engineering Coursework Automation Playbook
links: [ChatGPT Plus Direct Top-Up|http://47.84.241.104/sku/G82116916, Gemini Pro iOS Top-Up|https://www.16688.com.cn/goods/G69445694, Dual-ISP Static Residential IP|http://47.84.241.104/sku/residential-ip, Claude King No. 1 Shop|https://www.16688.com.cn/shop/CLAUDEKING-NO1]
---

The most exhausting part of an undergraduate gear reducer project is never the textbook formula. It is hearing your advisor point at the screen before the defense and say: "That output shaft looks thin. Step it up one size."

A gear reducer is not twelve independent files; it is a tightly coupled graph of national-standard constraints. As long as your calculations, CAD assembly, and written report live in separate islands—Excel, SolidWorks, and Word—rework is not bad luck. It is arithmetic certainty.

This post will not teach you to hand-code a 500-line macro, nor to paste a 40-page `.docx` into a chat box asking an LLM to spot stale numbers. We follow one causal chain: compute a real `30 mm → 35 mm` `GB/T` jump in Python, look squarely at the three walls that break manual workflows, and wire calculations, CAD, report generation, and automated checks into one executable pipeline. Your job is to understand the single-source-of-truth logic and verification boundaries; let Claude Code write the scripts, rebuild the models, render the report, and pass the gates.

![Editorial cutaway illustration of a cylindrical spur gear reducer](/posts/claude-reducer-cad-pipeline/01_reducer_pipeline_cover.jpg)
*Archival drafting cross-section: shafts, gears, bearings, and cast housing share one coupled set of geometric and standard-code constraints.*

## Bump a shaft from 30 mm to 35 mm, and assembly breaks before stress does

Most students react to "make it thicker" by re-checking bending stress and extruding one shaft segment 5 mm wider in CAD.

Hand that in and it usually gets bounced back on the spot. Let us compute a classic single-stage spur gear reducer against `GB/T 3480`, `GB/T 1095/1096`, `GB/T 276`, and the standard Wu Zongze coursework handbook in Python:

- Operating point: input power `P₁ = 5.5 kW`, pinion speed `n₁ = 960 r/min`, ratio `i = 4` (`n₂ = 240 r/min`), grade-8 enclosed spur gear mesh (`η_mesh = 0.97`, one pair of deep-groove ball bearings `η_brg = 0.99`), giving output power `P₂ = 5.282 kW`.
- Gear pair: quenched-and-tempered 45 steel, module `m = 3 mm`, teeth `z₁ = 20` and `z₂ = 80`, pressure angle `α = 20°`, center distance `a = 150 mm`, pitch diameters `d₁ = 60 mm` and `d₂ = 240 mm`, tip diameter `d_a2 = 246 mm`, face widths `b₁ = 60 mm` and `b₂ = 55 mm`.
- `GB/T 3480` check: transverse contact ratio `ε_α = 1.691`, `Z_H = 2.5`, `Z_E = 189.8 MPa^(1/2)`, `Z_ε = 0.877`, yielding contact stress `σ_H = 425.4 MPa` and root bending stresses `σ_F1 = 67.2 MPa`, `σ_F2 = 60.8 MPa`—physically sound.
- Output shaft loads: torque `T₂ = 210.17 N·m`, tangential force `F_t = 1751.4 N`, radial force `F_r = 637.5 N`, symmetric bearing radial reaction `F_R = 931.9 N`.

Now raise the output shaft journal and gear seat from **30 mm** to **35 mm**. That step is deliberately unforgiving: `30 mm` sits right on the `GB/T 1095` keyway cliff (`>22–30 mm` vs. `>30–38 mm`), and simultaneously triggers a `GB/T 276` bearing jump.

| Coupled item | `d = 30 mm` baseline | `d = 35 mm` revision | Ripple effect & trap |
| :--- | :--- | :--- | :--- |
| Parallel key (`GB/T 1095/1096` Type A, `L = 50 mm`) | `8×7×50` (`t₁ = 4.0, t₂ = 3.3`) | `10×8×50` (`t₁ = 5.0, t₂ = 3.3`) | Keyway deepens +1.0 mm; effective length `l = L − b` actually shrinks 42 → 40 mm |
| Deep-groove ball bearing (`GB/T 276` handbook) | `6206` (`D = 62, B = 16, C_r = 19.5 kN, C_0r = 11.3 kN`) | `6207` (`D = 72, B = 17, C_r = 25.7 kN, C_0r = 15.3 kN`) | OD jumps +10 mm; width grows +1 mm |
| Bearing center span `L` | `140.0 mm` | `141.0 mm` | Thicker bearing pushes span out; `M_max` edges 65.23 → 65.70 N·m |
| Keyed section modulus `W` | `2290.2 mm³` (−13.6% vs. solid) | `3566.4 mm³` (−15.3% vs. solid) | Deeper slot increases loss share, yet net `W` rises +55.7% |
| Combined stress `σ_ca` (`α = 0.6`) | **61.99 MPa** (breaks 60 MPa limit) | **39.87 MPa** | Drops 35.7%, clears the allowable limit |
| Key crushing stress `σ_p` | `95.31 MPa` | `75.06 MPa` | Drops 21.2% |
| Bearing life `L_10h` (`f_p = 1.2`) | `368,217 h` | `842,945 h` | 2.29× longer (pure gear load only, no overhung coupling force) |
| Gear hub (`D_h = 1.6d`) | `D_h = 48.0 mm`, `L_h = 36.0–45.0 mm` | `D_h = 56.0 mm`, `L_h = 42.0–52.5 mm` | Hub OD grows +8 mm; re-check web and shoulder |
| Shaft shoulder height (`0.07–0.10d`) | `2.1–3.0 mm` | `2.5–3.5 mm` | Must clear the larger bearing chamfer |
| Flanged end cap (`D₀ = D + 2.5d₃`) | `4×M6`, `D₀ = 77 mm`, `D₂ = 92 mm`, `d₄ = 33 mm` | `4×M8`, `D₀ = 92 mm`, `D₂ = 112 mm`, `d₄ = 38 mm` | Cap OD expands **+20 mm** (+10 mm per side) |

Look at that bottom row. Every stress number became safer, yet the flanged end cap grew 20 mm wider. Against a high-speed shaft on `6205` bearings (`D = 52 mm`, `4×M6`, `D₂ = 82 mm`) at center distance `a = 150 mm`, clearance between the two end-cap rims drops from `63 mm` to `53 mm`—on a compact two-stage box (`a = 100–125 mm`), the flanges collide outright. Meanwhile, the empirical wall thickness `δ = 0.025a + 1 = 4.75 mm` rounds up to the cast-iron floor `δ = 8 mm` (requiring gear-tip clearance `≥ 1.2δ = 9.6 mm`), while `M8` tapped thread engagement (`1.2–1.5d₃ = 9.6–12.0 mm`) exceeds the `8 mm` base wall and forces a thicker boss flange.

This is why pasting 40 pages of Word into a chat window and asking "did I miss anything?" fails in practice. Probabilistic text scanning happily updates the BOM to `6207` while leaving `L = 140 mm` in Chapter 3 or forgetting that Type-A rounded keys lose 2 mm of working length when widened. Defense committees love testing exactly those cross-chapter couplings.

![Cutaway industrial gearbox exhibit at the Unimog Museum](/posts/claude-reducer-cad-pipeline/02_real_gear_reducer_cutaway.jpg)
*Industrial gearbox cutaway (source: Wikimedia Commons · Unimog Museum, Public Domain): red-painted section planes expose cast housing wall thickness, boss flanges, and tight internal gear clearance—every radial step-up steals space from its neighbor.*

## Build one source of truth before touching CAD

Once you see the coupling wall, the first road to build is simple: **only one file in the entire project is allowed to compute anything.**

Think of a paper-ticket diner versus a kitchen display system. On paper, changing an order means walking to three stations to scratch out old lines. On a display system, you update one ticket and every screen refreshes together.

A clean reducer repo only needs three layers:

```text
reducer_project/
├── specs/
│   └── reducer_params.json      # Only file humans edit by hand
├── skills/
│   └── gb_tables/               # Locked GB/T 1095/1096, GB/T 276, empirical rules
├── engine/
│   ├── calc_reducer.py          # Python solver -> computed_ledger.json
│   └── verify_reducer.py        # Gate checks (codes, limits, clearance, stale scan)
├── cad/
│   ├── update_solidworks.py     # pywin32 COM driver for SolidWorks equations/exports
│   ├── build_freecad.py         # Open-source option: FreeCAD Python API solids
│   └── draw_dxf.py              # Offline ezdxf sections, keyways, and title blocks
└── docs/
    ├── template.docx            # School-issued Word layout template
    └── render_report.py         # Injects ledger + regenerated figures into report & BOM
```

`reducer_params.json` stays short enough to read in five seconds:

```json
{
  "gear_stage": { "P1_kW": 5.5, "n1_rpm": 960, "m": 3.0, "z1": 20, "z2": 80, "b2": 55.0 },
  "output_shaft": { "d_mm": 35.0, "material": "45_steel_QT", "key_L_mm": 50.0, "key_type": "A" },
  "handbook_profile": "wu_zongze_classic",
  "housing": { "delta_min_mm": 8.0, "tip_gap_factor": 1.2 }
}
```

Recording **`handbook_profile`** pays off immediately at defense time: classic coursework handbooks list `6206` at `C_r = 19.5 kN`, whereas modern SKF Explorer catalogs list `20.3 kN`. Every derived value lands in `computed_ledger.json` with its table source attached. Downstream CAD scripts and report templates are forbidden from recomputing formulas—they read the ledger verbatim.

With Claude Code in 2026, you do not need to memorize `pywin32` or every row of `GB/T 1095`. Put your assignment PDF and table rules in local `skills/`—think of them as SOP manuals opened on demand—and tell the agent: *"Set `output_shaft.d_mm` to 35, run the full pipeline, and print the before/after diff ledger."*

## Wiring CAD and Word when neither speaks CLI

With the ledger working, you immediately hit the second wall: professors want a 3D assembly, A0/A1 engineering drawings, and a formatted 40-page report, while legacy desktop software was never built around a command line.

Pick the interface path that matches your machine:

**Windows workstation with SolidWorks or AutoCAD:** use `pywin32` COM automation plus offline `ezdxf`. Connect directly to SolidWorks, push `d_mm`, `D_brg`, `key_b`, `t1`, `D0`, and `D2` from `computed_ledger.json` into `EquationMgr`, invoke `EditRebuild3()`, and batch-export STEP and drawing PDFs. Generate 2D cross-sections, keyway details, and title blocks offline with `ezdxf`—no AutoCAD launch required. For stubborn legacy dialogs with no API, a vision-capable desktop agent (Computer Use) can handle the final export clicks.

**Laptop without commercial licenses:** use **FreeCAD Python API** (OpenCASCADE kernel) plus `ezdxf`. Involute tooth profiles, stepped shafts, keys, and housing ribs all build directly from Python scripts, cross-platform and free.

![Exploded 3D CAD model of spur gear, parallel key, and stepped shaft](/posts/claude-reducer-cad-pipeline/03_real_cad_gear_assembly.jpg)
*Exploded 3D CAD model of a spur gear, Type-A parallel key, and stepped shaft (source: Wikimedia Commons, CC BY-SA 4.0): keyway width/depth, shoulder height, and hub bore must share one driving variable set or the assembly immediately drifts.*

For the written report and `BOM.csv`, embed placeholders in your school's `.docx` or LaTeX template and render everything via `python-docx` or Jinja2 straight from `computed_ledger.json`, pulling in freshly exported figures in the same pass.

Watch out for CAD automation's nastiest trap: **topological naming drift**. Recording a macro against clicked edge IDs breaks chamfers and keyway sketches the moment geometry regenerates. Instruct Claude Code to anchor every feature to datum planes and global equation variables instead.

## Running green is not the same as defense-ready

Once the pipeline executes end to end, you hit the third wall: **an agent can silently fudge the result.**

A red traceback is easy to fix. Far more dangerous is a script that updates the 3D bearing to `6207`, reads a cached `D0 = 77 mm` on the end-cap drawing, and prints a cheerful green summary.

Put a five-rule **verification gate** (`verify_reducer.py`) at the end of the pipeline so Claude Code loops—generate, check, fix, re-run—until every assertion passes:

```python
# 1. Standard-code lock: forbid stale keys or bearings after crossing d=30 mm
assert ledger["key"]["spec"] == gb1095_lookup(d)["spec"]
assert ledger["bearing"]["model"] == gb276_lookup(d)["model"]

# 2. Strength & gear stress limits
assert ledger["stress"]["sigma_ca_MPa"] <= 60.0
assert ledger["stress"]["sigma_p_MPa"] <= 100.0
assert ledger["gear"]["sigma_H_MPa"] <= ledger["gear"]["sigma_HP_MPa"]

# 3. Housing clearance & bolt engagement constraints
assert ledger["housing"]["tip_gap_mm"] >= 1.2 * ledger["housing"]["delta_mm"]
assert ledger["housing"]["center_dist_mm"] - (D2_low + D2_high) / 2.0 > 0
assert ledger["end_cap"]["thread_depth_mm"] >= 1.2 * ledger["end_cap"]["screw_d_mm"]

# 4. Cross-artifact stale-token scan across DXF, BOM.csv, and rendered DOCX/TeX
for stale_token in ["6206", "8×7", "D2 = 92"]:
    assert stale_token not in rendered_text, f"Stale parameter leaked: {stale_token}"

# 5. Solid boolean interference check (SolidWorks InterferenceDetectionManager / FreeCAD common.Volume)
assert interference_volume_mm3 == 0.0
```

Rules 4 and 5 are worth more than any clever prompting trick. Whenever a stale `6206` leaks into Chapter 3 or an enlarged end cap overlaps a neighboring boss, the non-zero exit code forces Claude Code back into the scripts to repair and rebuild.

![Editorial concept illustration of one shaft parameter driving gear, bearing, drawing, and report alignment](/posts/claude-reducer-cad-pipeline/04_coupling_loop_editorial.jpg)
*Single-source-of-truth concept: one shaft parameter synchronizes gear, bearing, blueprint, and specification sheets, gated at the end against stale values and interference.*

## Keep humans on the two calls that matter

Mechanical design coursework was never meant to test who presses `Ctrl+H` fastest at 2 a.m. It tests whether you understand load paths, standard boundaries, and geometric interference.

When your repo flows `assignment → reducer_params.json → Python solver → CAD / ezdxf + report render → five verification gates`, a last-minute shaft change stops being an all-nighter and becomes a 30-second regression run. Humans keep the only two calls that actually demand engineering judgment: **confirming the task spec and handbook profile**, and **reviewing the final section view for manufacturability, lubrication paths, and assembly order**.

*Environment note: local scripts run on Python 3 with `ezdxf`, `python-docx`, and either `pywin32` (SolidWorks) or FreeCAD Python API; see the tool references below if you need a steady setup for long coursework runs.*
