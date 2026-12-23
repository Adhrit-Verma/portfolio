// Quick look at specific spots: node scripts/shot.mjs <route> <width>x<height> <id>[@fraction] ...
// Saves inspect/spot-<id>-<w>.png — for checking one fix without a full inspection.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { GPU, serve } from "./serve.mjs";

const [route, size, ...spots] = process.argv.slice(2);
const [W, H] = size.split("x").map(Number);
const { base, close } = await serve();
mkdirSync("inspect", { recursive: true });
const browser = await chromium.launch(GPU);
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.goto(base + route, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
for (const spot of spots) {
  const [id, frac = "0.3"] = spot.split("@");
  // walk there so scroll-triggered reveals fire on the way
  const target = await page.evaluate(([sid, f]) => {
    const r = document.getElementById(sid).getBoundingClientRect();
    return r.top + window.scrollY + r.height * Number(f) - window.innerHeight / 2;
  }, [id, frac]);
  const from = await page.evaluate(() => window.scrollY);
  for (let k = 1; k <= 10; k++) {
    await page.evaluate((y) => window.scrollTo(0, y), from + ((target - from) * k) / 10);
    await page.waitForTimeout(80);
  }
  await page.waitForTimeout(2600);
  await page.screenshot({ path: `inspect/spot-${id}-${W}.png` });
}
await browser.close();
close();
