# DRAFT — Design System

Bespoke system for `adhritverma.dev`. The site is a set of **engineering drawing sheets**.

The spine of the work is that **these systems run when nobody is watching** — Aviatrack enforces
DGCA rules at 3am, Jimmy's product is the gate that decides *not* to interrupt, TableFox refuses the
query, Contrast re-tests its own fixes before believing them. A drawing sheet is how that gets shown:
a draughtsman documents a machine precisely enough that someone else can build it and trust it.

Recruiter-first. Role, stack, years and three proof points are above the fold on every entry page.
The drawing is what makes them stay, never what they have to decode first.

Source of truth. Do not re-litigate these values elsewhere.

---

## 1. Colour

A drawing has **three inks on one ground**, and that is the whole palette. Restraint is the point:
the old site used six pop colours and nothing led.

| Token | Hex | Role |
|---|---|---|
| `ground` | `#0B0C0E` | The sheet. Cool graphite-black, very slightly blue (B>G>R) — never `#000`. |
| `ground-hi` | `#111317` | A raised sheet: panels, the title block, a hovered row. |
| `rule` | `#22262C` | Construction lines, sheet borders, the grid. |
| `rule-hi` | `#343A42` | A rule that matters: an active border, a table divider under a heading. |
| `graphite` | `#E6E8EC` | Drawn linework and body text. Never `#FFF`. |
| `lead` | `#9BA3AE` | Annotation, dimensions, secondary text. |
| `blueprint` | `#4DA3FF` | **The reference ink.** Construction geometry, section cuts, the active state. |
| `signal` | `#FF7A1A` | **The identity ink.** One per view: the CTA, the one number that matters, the hot node. |
| `revision` | `#FF4D4D` | The red pencil. Limits, known gaps, "not yet verified". Used sparingly and literally. |

Contrast on `ground`: `graphite` 15.8:1 · `lead` 7.4:1 · `signal` 7.1:1 · `blueprint` 7.6:1 ·
`revision` 5.3:1. Never set text in `rule` or `rule-hi` — they are linework only.

**Rules.** One `signal` element per viewport, and it is always the thing you want clicked or read.
`blueprint` carries geometry and system state, never emphasis. `revision` only ever marks something
genuinely unproven — it is a factual mark, not decoration. Colour never carries meaning alone: a
revision mark always has the word beside it.

## 2. Typography

| Face | Where | Why |
|---|---|---|
| **Space Grotesk** | Headings, the giant sheet titles, figures | A precise grotesque with real character in the digits and the `g`. Holds at 12rem and at 1rem. |
| **JetBrains Mono** | All drawing annotation — dimensions, callout numbers, title blocks, nav, labels | A real code face with tabular figures. Everything a draughtsman would hand-letter is set in it. |
| **Inter** | Body copy | Gets out of the way. |

Set headings at `letter-spacing: -0.03em` and `line-height: 0.92`. Annotation is always uppercase,
`0.14em` tracking, `0.6875rem`. Figures in a title block are tabular (`font-variant-numeric:
tabular-nums`) so a counter never reflows.

Sheet titles are capped by **both** axes — `clamp(min, min(Nvw, Msvh), max)` — so a wide, short
window never pushes a title into the sheet border.

## 3. The drawing (`src/lib/draw.ts`, `src/components/Axon.tsx`)

Every system is drawn as an **exploded axonometric**: SVG linework, not WebGL. Crisper at any zoom,
a tenth of the weight, animates with `stroke-dashoffset`, and it is what a drawing actually is.

- **Projection** is true isometric: `sx = (x − z)·cos30`, `sy = y + (x + z)·sin30`. One helper, used
  by everything, so no two diagrams disagree about which way is up.
- **Geometry is the project's own data.** `flow.nodes` in `projects.ts` is the single source: each
  node becomes a slab in the assembly, exploded along Y, with a numbered leader line out to its
  callout. The written steps and the drawing can never drift, because they are one array.
- **A sheet** carries: the drawing, a dimension line spanning the assembly, numbered callouts, and a
  **title block** bottom-right (title, revision, scale, drawn-by, date, sheet N of M).
- **Line weights** are a real hierarchy, in three values only: `0.75` construction and hidden detail
  (dashed, `rule`), `1.25` visible edges (`graphite`), `2` the section cut and the hot node
  (`signal`). Never introduce a fourth.
- **Hidden detail is dashed** (`4 3`), construction lines are dashed finer (`2 4`) — the standard
  convention, and it reads instantly to anyone who has held a drawing.

## 4. Motion vocabulary

The drawing **assembles itself**. Nothing glitches, nothing shakes; a draughtsman's hand is steady.

| Name | What | Owner |
|---|---|---|
| `draw-on` | Linework drawn with `stroke-dashoffset` from its length to 0, scroll-scrubbed per sheet. | GSAP |
| `explode` | Parts separate along the assembly axis as the sheet enters; they close again on exit. | GSAP |
| `dimension` | A dimension line extends, then its figure counts up to the real number. | WAAPI + `CountUp` port |
| `callout` | A numbered pin and its leader line wipe in, staggered 80 ms down the stack. | WAAPI |
| `entrance` | One master timeline, once per page, `fill: backwards`, staggered by role. | WAAPI |
| `settle` | Hover/active state on any control: 150 ms, `cubic-bezier(.165,.84,.44,1)`. | CSS |

**Durations**: 100 / 150 / 200 ms for state, 400–1600 ms for entrance and draw-on. Two easings only:
`cubic-bezier(.165,.84,.44,1)` (ease-out-quart, for anything arriving) and `cubic-bezier(.6,0,.2,1)`
(for anything leaving). No bounce, ever.

**Performance rules** — keep these true:
- Animate `transform`, `opacity` and `stroke-dashoffset` only. Never `width`/`height`/`filter` per frame.
- No `backdrop-filter`. Panels are a solid tone step, per §5.
- Looping animation pauses off screen (`AnimationGate`).
- SVG is static markup; GSAP touches attributes on enter and leave, not every frame.

## 5. Surface

Taken from Unsloth Studio's frontend: **tone difference instead of dividers**. A panel is a step
lighter than the sheet, not a grey box outlined on every side.

- Fill: `color-mix(in srgb, var(--color-graphite) 4%, transparent)`, hover `7%`.
- A **border is only for a true frame** — the sheet border and the title block, where a drawing
  genuinely has a line. Everywhere else, tone does the work.
- Derived rings, never a second hard-coded palette: `ring-soft` = graphite 20% into `rule`;
  `ring-active` = 45%.
- The hairline on a framed panel is a 1.25px gradient edge made with a masked `::before`
  (`mask-composite: exclude`) — bright at the top-left corner where the light is, clear at the
  opposite corner. Ported from React Bits' SpotlightCard, not copied.
- Controls are **pill**-shaped only when they are an action; a sheet, a panel and a title block are
  square, because a drawing has no rounded corners.

## 6. Accessibility floor

- **Reduced motion**: no draw-on, no explode, no entrance, no smooth scroll. Every drawing renders in
  its finished, assembled state, at full opacity, with its callouts in place.
- The drawing is decorative and `aria-hidden`; everything it says is said in text too — the assembly
  is also an ordered list of steps, the dimension figure is also written in the title block.
- Text never sits on linework: copy blocks live in their own column, never over the drawing.
- One `h1` per page, sections `aria-labelledby`, `:focus-visible` is a 2px `blueprint` ring at 3px
  offset, everything keyboard-reachable.
- Content is in the DOM at full opacity without JS. The drawing is progressive enhancement.
- Figures are `tabular-nums` and have an `sr-only` plain reading, so a counter mid-animation never
  reads as a wrong number to a screen reader.

## 7. Sources

Per `best-design-sources`, this system takes:
- **MotionSites** (`designer-portfolio`): the measured design-unit scaling system (`--u` cover /
  `--uc` contain against a reference frame), and one Web Animations entrance timeline run once with
  role-staggered delays, `fill: backwards` and a load failsafe.
- **React Bits**: SpotlightCard's masked gradient hairline (`mask-composite`), CountUp's digit-slot
  roll for title-block figures, DecryptedText's per-glyph settle ported to dimension figures snapping
  in. All ported to vanilla/React here — no `motion/react` dependency added.
- **Unsloth Studio**: borderless soft washes via `color-mix`, derived ring tokens, tone-step panels
  instead of outlines, and the 100/150/200 ms + ease-out-quart motion scale.

Nothing is pasted: no brands, no prompt text, no AGPL code.
