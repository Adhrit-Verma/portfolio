# DRAFT — Adhrit Verma

Portfolio for a **backend engineer (GenAI systems)**, built as a set of **engineering drawing
sheets**. Every system is presented the way a draughtsman would document a machine: an exploded
axonometric of how a request travels through it, numbered callouts, measured figures, a title block,
and — in red pencil — what is still unproven.

The spine is that **these systems run when nobody is watching**: Aviatrack enforces DGCA duty rules
at 3am, Jimmy's product is the gate that decides *not* to interrupt, TableFox refuses the query,
Contrast re-tests its own fixes before believing them.

Recruiter-first: role, stack, years and three proof points are above the fold on every entry page.

Pages: `/` (general arrangement), `/work` (sheet index), `/work/[slug]` (one sheet per system),
`/record` (the dense, scannable CV page).

Design decisions and token values live in [design-system.md](design-system.md). **It is the source of
truth — do not re-litigate those values in components.**

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build       # static export -> out/
npx serve out       # preview the export exactly as Netlify will serve it
npx eslint src      # lint (clean)
npx tsc --noEmit    # typecheck (clean)
npm run inspect     # Playwright + axe over every route × desktop/mobile/reduced-motion
```

Node 20+. No env vars, no external services.

`next.config.ts` sets `output: "export"`, so `npm run build` writes plain files to `out/`
and there is no server to run — `npm start` does not apply.

## Dependencies

`next`, `react`, `react-dom`. That is the whole runtime list.

The drawings are **SVG linework, not WebGL** — crisper at any zoom, a fraction of the weight, and
animated with `stroke-dashoffset` rather than a render loop. That removed `three`,
`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `postprocessing`, `gsap`
and `lenis`. Entrances are CSS keyed off one `data-drawn` attribute set by a single
[`useDrawn`](src/lib/useDrawn.ts) IntersectionObserver hook, so nothing animates per frame and the
finished state is what renders without JS.

## How a drawing is made

[`src/lib/draw.ts`](src/lib/draw.ts) holds the isometric projection and the assembly builder — pure
functions, no React. [`src/components/Axon.tsx`](src/components/Axon.tsx) is its only consumer.

**Geometry is never authored by hand.** An assembly is built from a project's `flow.nodes` in
[`src/lib/projects.ts`](src/lib/projects.ts), which is also what renders the written callout list.
The drawing and the prose are the same array and cannot drift apart. To change a pipeline, edit
`flow.nodes` — the drawing follows.

## Deploy to Netlify

[netlify.toml](netlify.toml) has everything: build command, publish directory (`out`), and
Node version. Nothing to configure in the Netlify UI.

**From the dashboard:** *Add new site → Import an existing project*, pick this repo, deploy.
Netlify reads `netlify.toml` and the detected settings will already be correct.

## Content notes

Copy comes from the master resume (Software Engineer — Backend, Nov 2026), cross-checked against the
live public repos at [github.com/Adhrit-Verma](https://github.com/Adhrit-Verma).
**Where a repo and the resume disagree, the repo wins** — it is the artifact a reader can go and
verify.

> **Known divergence:** the resume claims TableFox cuts agent tokens by ~24% (1,892 vs 2,493). The
> repo's current benchmark reads **2,395 vs 2,493** — roughly 4% — because the packs now carry types,
> dates, amounts and status values. This site leads on the figures that still hold: **80 ms median
> against 282 ms**, and **96.9%** of needed tables in the top 6 on a 71-table, 25M-row database.
> **The resume PDF should be corrected.**

**Current** (a full sheet each): Jimmy, Contrast, ClauseGuard, TableFox, LookOut.
**Archive** (shorter sheets): Gradient Dense Code, Two-Agent Self-Extending AI System.

Aviatrack and the HRM platform live in the Record page rather than the sheet index — they are client
work, not public repos.

LookOut is distributed as a signed APK and has no public repo, so its sheet links to
[lookoutapp.pages.dev](https://lookoutapp.pages.dev) instead of GitHub.

To add or move a system, edit the `projects` array in [src/lib/projects.ts](src/lib/projects.ts);
`tier: "featured"` puts it in Current, `"recovered"` in Archive. No component changes needed.

## Accessibility

`npm run inspect` runs every route at 1440×900, 390×844 and with `prefers-reduced-motion: reduce`,
checking console errors, broken images, horizontal overflow, invisible text and axe-core WCAG 2 A/AA.
**It currently reports 0 findings across 33 runs.** Keep it there.

Drawings are `aria-hidden` and everything they say is also said in text — the assembly is an ordered
list, the figures are written out. Under reduced motion every drawing renders assembled.
