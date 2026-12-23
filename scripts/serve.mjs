// Serves the static export in out/ the way Netlify does: clean URLs, 404.html, byte ranges.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
if (!existsSync(OUT)) throw new Error("out/ missing — run `npm run build` first");

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".mp4": "video/mp4", ".svg": "image/svg+xml", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".json": "application/json", ".txt": "text/plain" };
const resolveFile = (url) => {
  const p = decodeURIComponent(new URL(url, "http://x").pathname);
  for (const c of [p, `${p}.html`, path.join(p, "index.html")]) {
    const f = path.join(OUT, c);
    if (f.startsWith(OUT) && existsSync(f) && statSync(f).isFile()) return [f, 200];
  }
  return [path.join(OUT, "404.html"), 404];
};
const server = createServer((req, res) => {
  const [f, code] = resolveFile(req.url);
  const buf = readFileSync(f);
  const type = TYPES[path.extname(f)] ?? "application/octet-stream";
  const range = req.headers.range?.match(/bytes=(\d+)-(\d*)/);
  if (range && code === 200) {
    const start = +range[1], end = range[2] ? +range[2] : buf.length - 1;
    res.writeHead(206, { "Content-Type": type, "Content-Range": `bytes ${start}-${end}/${buf.length}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1 });
    return res.end(buf.subarray(start, end + 1));
  }
  res.writeHead(code, { "Content-Type": type, "Accept-Ranges": "bytes" });
  res.end(buf);
});
export async function serve() {
  await new Promise((r) => server.listen(0, r));
  return { base: `http://localhost:${server.address().port}`, close: () => server.close() };
}

// GPU flags so the WebGL city renders headless.
export const GPU = { args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader"] };
