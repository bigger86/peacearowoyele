# GAPS.md — Source vs Clone comparison

SOURCE: https://www.byblessing.com/ (Blessing Atewe)
CLONE: https://peacearowoyele.vercel.app/ (Peace Arowoyele) — fixes below are
live in the codebase; redeploy to Vercel to make them live at that URL (see
note at the end).

Methodology: Playwright, real browser, full-page + viewport screenshots,
accessibility-tree box snapshots (`boxes:true`), computed-style extraction,
at 1440/768/390px, on both sites. Content (photos, copy, client project
names) deliberately NOT copied from the source — see the assistant's
standing content boundary agreed with the user. Layout, type scale, color
values, spacing, and animation mechanics ARE matched exactly where
measured.

Status legend: **FIXED** (changed + re-verified by fresh screenshot/DOM
check) / **OPEN** (confirmed gap, not yet fixed) / **BLOCKED** (cannot fix,
reason given).

| # | Page / section | Width | Source | Clone (before) | Fix applied | Status |
|---|---|---|---|---|---|---|
| 1 | Global / Header | 1440 | `position:fixed`, floats over hero, translucent+blurred bg | `position:sticky`, pushed hero down | Changed to `position:fixed`; hero now sits full-bleed behind it | **FIXED** |
| 2 | Home / Header | 1440 | No logo on Home; nav alone, right-aligned | Logo always shown | Logo hidden (`visibility:hidden`, kept in flow for spacing) on `/` only | **FIXED** |
| 3 | Global / Header height | 1440 | 76px | 71px | Set to 76px | **FIXED** |
| 4 | Home / Hero | 1440 | `height:100vh`; grid 43%/57% | `min-height:70vh`; grid `1fr 1.2fr` | `height:100vh`; `grid-template-columns:43% 57%` | **FIXED** |
| 5 | Home / Hero text position | 1440 | Bottom-weighted (~510px empty above, ~97px below) | Vertically centered | `justify-content:flex-end` + `padding-bottom:10vh` on text column | **FIXED** |
| 6 | Home / Hero name | 1440 | Forced 2 stacked lines (first/last name) | Single wrapping text node | Split into two `<span>` lines; also had to reduce font-size (9.5vw → 7.2vw) after first fix caused "AROWOYELE" to overflow past the viewport edge — verified fitting cleanly at 1440 and 390 | **FIXED** |
| 7 | Home / Statement heading | 1440 | 80.64px/weight 500/line-height 0.87/letter-spacing -6%; one phrase per forced line | Wrapping paragraph, weight 800, looser tracking | Rebuilt as 4 stacked block-level lines; font-size/weight/line-height/letter-spacing matched | **FIXED** |
| 8 | Home / Featured work | 1440 | 2-column: intro text (left, 558px) / row list (right, 753px) | Single column, stacked | Rebuilt as `.featured-grid` 2-column layout | **FIXED** |
| 9 | Home / Featured heading | 1440 | 83.52px/weight 700/-4% tracking, forced 2-line "Featured"/"work" | Single line, smaller | Split into 2 stacked spans, size/weight/tracking matched | **FIXED** |
| 10 | My work (Work page) | 1440 | Centered editorial list, "MY WORK" w/ typewriter+blinking cursor, no thumbnails, meta hidden until hover | Same thumbnail-row component as Home | New `Work.jsx`: typed-text heading + blink-cursor, centered title-only list, meta fades in on hover | **FIXED** |
| 11 | About / Intro | 1440 | 2-column auto-scrolling vertical image marquee (duplicated content, looping) | Static 2-item row | Built `MarqueeColumn` (2 columns, opposite directions, CSS `@keyframes` loop, masked edges) | **FIXED** (mechanism matches; see note on content below) |
| 12 | About / second mosaic | 1440 | Second smaller stacked-cluster mosaic beside "What I do" | Not present | Added `ClusterMosaic` (overlapping offset image pairs) in a new 2-col `.about-section--split` | **FIXED** |
| 13 | About / Tools heading | 1440 | Built from per-word spans (reveal/marquee mechanism) | Plain static text | Rebuilt as per-word `<span>`s with comma-join via CSS | **FIXED** (structure matches; no extra motion added — see Remaining Differences) |
| 14 | Contact / Intro | 1440 | 2-column: heading left / paragraph right, full width | Centered single column, 640px max-width | Rebuilt as `.contact-hero-top` 2-col grid | **FIXED** |
| 15 | Contact / price block | 1440 | Full-width horizontal row, no card bg | Centered boxed card | Rebuilt as full-width row with top/bottom rules, no background | **FIXED** |
| 16 | Contact / "What we cover" | 1440 | 4 columns, one row | 2×2 grid | Changed to `repeat(4, 1fr)` (with 2-col/1-col responsive fallback) | **FIXED** |
| 17 | Contact / links list | 1440 | Label column ~200px | ~96px | Widened to 13.8rem; **follow-up bug found+fixed**: this overflowed the viewport horizontally at 390px (email address had no room to wrap) — added `min-width:0`/`overflow-wrap` and a 560px breakpoint that stacks label above value | **FIXED** |
| 18 | Project detail / page number | 1440 | Huge decorative numeral | Small inline text | Added large (`clamp(4rem,14vw,10rem)`) numeral behind the "Project" label | **FIXED** |
| 19 | Project detail / statement banner | 1440 | Full-bleed, ~90vh, background derived from project's own palette | Small rounded `--panel` box | Full-bleed `min-height:60vh` section; background now reads `project.palette[0]` with computed contrast text color | **FIXED** |
| 20 | Project detail / Palette section | 1440 | Custom background overriding the active theme | Used global `--panel` | Section now uses a palette swatch as its own background (mechanism, original code — not Blessing's specific art) | **FIXED** |
| 21 | Project detail / Concept section | 1440 | Custom background; 2-image offset/overlapping composition | Global theme bg; images stacked plainly | Added palette-driven background + rotated offset 2-image composition (`--back`/`--front`) | **FIXED** |
| 22 | Project detail / Gallery images | 1440 | ~317px wide | ~420px (clamp max) | Changed clamp max to 320px / 22vw | **FIXED** |
| 23 | Global / mobile nav | 768, 390 | Nav stays on one line at every width down to 390px; theme switcher compacts | At 390px the clone's nav **wrapped to 2 lines and the theme switcher overflowed off-screen**; separately, the header logo wrapped to 2 lines on non-Home pages, and the widened contact-link labels (#17) caused horizontal page overflow | Added a 480px nav breakpoint (smaller gaps/font), theme switcher now swaps to single-letter labels (L/D/O) below 480px via `aria-hidden` span toggle, logo got `white-space:nowrap` + smaller font, contact-links breakpoint added | **FIXED** — re-verified: `scrollWidth === clientWidth` (no horizontal overflow) at 390px on all 5 page types |
| 24 | Global / full animation-keyframe inventory | all | ~29 named keyframes in source CSS beyond what's cataloged in rows 1-23 | Only hover split-text + GSAP scroll-fade existed | Not pursued beyond the effects tied to a concrete section gap above (marquee loop, typewriter+cursor, hover-reveal meta, alternating-line/statement reveal) | **BLOCKED (scope)** — see note |

**Note on #24**: a full reverse-engineering of all 29 declared keyframes in
the source's production CSS (reading minified rules for effects with no
visible/structural footprint in the 5 pages audited) was not completed —
the ones that surfaced through direct visual/structural comparison are
built; others (if any exist purely as decorative micro-polish with no
layout consequence) are not inventoried. Flagging this honestly rather
than claiming full coverage.

**Note on #11/#13 content**: the marquee and per-word tools heading
mechanisms are built and verified working with placeholder content (2
seeded projects, repeated to fill the columns). They will look richer once
real project photos are populated — the mechanism doesn't change, only the
inputs.

## What was explicitly NOT ported (by design, not oversight)
- Blessing Atewe's actual photos, written case-study copy, and specific
  client project content (ARK Furniture, Late Set Entertainment, etc.) —
  per the standing content boundary agreed with the user at the start of
  this rebuild.
- Literal CSS/JS source code — behavior and exact measured values (box
  positions, font sizes, colors, timing) were read from the rendered
  source and reimplemented as original code.
- The source's commercial "Creato Display" font (paid license) — Archivo
  is used as the measured-equivalent substitute, per earlier agreement.

## Fix order followed (per instructions)
Layout/structure → typography → colors → images/icons → responsive →
animations. Responsive bugs introduced by the structural fixes themselves
(nav wrap/overflow, contact-link overflow) were caught and fixed in the
same pass before calling any row done.

## Deployment note
All fixes above are committed-ready in the local `portfolio-site` working
tree and verified against `localhost:5173`, NOT yet pushed/deployed — the
live `https://peacearowoyele.vercel.app/` URL still reflects the
pre-fix version until this is pushed.
