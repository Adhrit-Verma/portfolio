# Signal City: Adhrit Verma

Portfolio for a **backend engineer (GenAI systems)**, built as **one night in one city**. It opens at
dusk when the last person logs off, passes through a district per project, and ends at sunrise with
everything still running. Each district shows how its project works: TableFox lights 6 towers out of
71, Jimmy lights four windows, ClauseGuard raises one red flag.

Pages: `/` (the night), `/work` (a frame per system), `/work/[slug]` (one system in full),
`/record` (the scannable CV page).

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

`next`, `react`, `react-dom`. That is the whole runtime list. The city is raw WebGL2.

## How the city works

- [`src/lib/city.ts`](src/lib/city.ts): the scenes (palette, hour, caption, what lights up) and the skyline.
- [`src/components/City.tsx`](src/components/City.tsx): one fixed canvas in the root layout. It finds the
  `[data-scene]` section filling most of the screen and melts to it.
- [`src/components/film.tsx`](src/components/film.tsx): the pieces pages are built from.

After changing a scene or adding a project, reshoot the share cards and `/work` frames (needs ffmpeg):

```bash
npm run build && node scripts/stills.mjs && npm run build
```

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

**Featured** (a scene on the home page): Jimmy, Contrast, ClauseGuard, TableFox, LookOut.
**Recovered** (listed below them): Gradient Dense Code, Self-Extending Agents.

Aviatrack and the HRM platform live on the Record page: they are client work, not public repos.

LookOut is distributed as a signed APK and has no public repo, so its page links to
[lookoutapp.pages.dev](https://lookoutapp.pages.dev) instead of GitHub.

Jimmy's installer is **not** code-signed. Do not call it signed.

To add a system, add it to [src/lib/projects.ts](src/lib/projects.ts), then give it a scene with the
same id in [src/lib/city.ts](src/lib/city.ts).

## Accessibility

`npm run inspect` runs every route at 1440×900, 390×844 and with `prefers-reduced-motion: reduce`,
checking console errors, broken images, horizontal overflow, invisible text and axe-core WCAG 2 A/AA.
**It currently reports 0 findings across 33 runs.** Keep it there.

The city is `aria-hidden`, can be paused from the bottom bar, and is a still frame under reduced motion.
Without WebGL2 or JavaScript there is a CSS sunset and all the content.
