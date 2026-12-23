// Frames of the city, shot from the built site:
//   public/og/<slug>.jpg     1200×630 share cards, type included
//   public/city/<slug>.webp  1280×720 textless frames for /work
//
//   npm run build && node scripts/stills.mjs && npm run build
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { chromium } from "playwright";
import { GPU, serve } from "./serve.mjs";

const slugs = [...readFileSync("src/lib/projects.ts", "utf8").matchAll(/slug: "([\w-]+)"/g)].map((m) => m[1]);
const { base, close } = await serve();
const browser = await chromium.launch(GPU);
const tmp = mkdtempSync(path.join(tmpdir(), "stills-"));
mkdirSync("public/city", { recursive: true });

const shoot = async (route, width, height, css, file, args = {}) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(base + route, { waitUntil: "load" });
  await page.addStyleTag({ content: css });
  await page.waitForTimeout(4500); // the melt clears and the wire finishes drawing
  await page.screenshot({ path: file, ...args });
  await page.close();
};
const card = ".subtitle-bar, header, .shot .btn { visibility: hidden } .shot { padding-bottom: 0 !important }";
const jobs = [["home", "/"], ...slugs.map((s) => [s, `/work/${s}`])].map(([s, r]) => () => shoot(r, 1200, 630, card, `public/og/${s}.jpg`, { type: "jpeg", quality: 86 }));
for (const s of slugs)
  jobs.push(async () => {
    const png = path.join(tmp, `${s}.png`);
    await shoot(`/work/${s}`, 1280, 720, "body > :not(.city) { visibility: hidden !important }", png);
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", png, "-q:v", "82", `public/city/${s}.webp`]);
  });
await Promise.all(Array.from({ length: 5 }, async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close();
close();
