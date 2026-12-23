/**
 * Signal City — the data half. Pure: no DOM, no GL.
 *
 * One city, one night. Every page section that wants to see it names a scene
 * (`data-scene`), and City.tsx melts to it. A scene is a palette, an hour, a
 * stretch of the skyline and one idea about how that project works.
 */

type RGB = [number, number, number];

/** How the lit towers behave. Must match the `mode` branches in the shader. */
const MODE = { plain: 0, windows: 1, sweep: 2, flag: 3, levels: 4, build: 5, dark: 6 } as const;

export type Scene = {
  time: string;
  caption: string;
  /** zenith → horizon */
  sky: [RGB, RGB, RGB, RGB, RGB, RGB];
  near: RGB;
  mid: RGB;
  far: RGB;
  edge: RGB;
  win: RGB;
  lit: RGB;
  streak: RGB;
  /** x (0–1), height above the horizon (0–1), strength */
  sun: [number, number, number];
  density: number;
  zoom: number;
  /** where along the city the camera stands, in tower-widths */
  pan: number;
  /** screen positions (0–1) of the towers this scene is about */
  at: number[];
  link: boolean;
  mode: number;
};

const NIGHT: Scene["sky"] = [[5, 8, 24], [9, 16, 44], [18, 34, 74], [34, 66, 110], [70, 116, 146], [150, 184, 186]];
const DUSK: Scene["sky"] = [[22, 20, 52], [62, 38, 92], [150, 58, 100], [236, 104, 74], [255, 176, 88], [255, 226, 160]];
const GOLD: RGB = [255, 196, 84];

export const scenes = {
  dusk: {
    time: "18:42", caption: "The last person logs off", sky: DUSK,
    near: [15, 12, 26], mid: [42, 26, 56], far: [92, 44, 82], edge: [105, 56, 66],
    win: [255, 190, 110], lit: GOLD, streak: [255, 150, 92],
    sun: [0.33, 0.1, 1.5], density: 0.2, zoom: 1, pan: 1.4, at: [0.04, 0.26, 0.53, 0.86], link: true, mode: MODE.dark,
  },
  jimmy: {
    time: "20:15", caption: "Four windows an hour, no more",
    sky: [[12, 8, 30], [26, 16, 60], [52, 28, 96], [92, 48, 130], [150, 86, 160], [220, 150, 190]],
    near: [9, 7, 20], mid: [22, 14, 44], far: [44, 26, 76], edge: [54, 36, 84],
    win: [96, 74, 130], lit: [255, 214, 120], streak: [190, 120, 220],
    sun: [0.72, 0.06, 0.9], density: 0.05, zoom: 1.4, pan: 9, at: [0.2, 0.44, 0.66, 0.88], link: false, mode: MODE.windows,
  },
  contrast: {
    time: "21:50", caption: "The beam re-checks what it fixed",
    sky: [[3, 14, 20], [6, 28, 38], [10, 52, 62], [22, 88, 92], [80, 140, 130], [180, 210, 180]],
    near: [4, 12, 18], mid: [8, 28, 36], far: [14, 48, 56], edge: [30, 90, 90],
    win: [170, 240, 210], lit: [214, 255, 226], streak: [90, 200, 170],
    sun: [0.3, 0.05, 0.9], density: 0.3, zoom: 1.25, pan: 18, at: [], link: false, mode: MODE.sweep,
  },
  clauseguard: {
    time: "23:30", caption: "Three agents read, one flag goes up",
    sky: [[18, 4, 14], [42, 8, 24], [84, 16, 34], [140, 34, 40], [200, 80, 56], [240, 150, 96]],
    near: [14, 5, 12], mid: [38, 10, 22], far: [74, 18, 34], edge: [96, 30, 36],
    win: [230, 130, 90], lit: GOLD, streak: [230, 96, 70],
    sun: [0.5, 0.04, 0.8], density: 0.07, zoom: 1.45, pan: 27, at: [0.12, 0.36, 0.6, 0.84], link: true, mode: MODE.flag,
  },
  tablefox: {
    time: "01:20", caption: "71 towers, six of them lit", sky: NIGHT,
    near: [6, 9, 20], mid: [9, 17, 40], far: [15, 28, 60], edge: [26, 43, 60],
    win: [74, 104, 128], lit: GOLD, streak: [96, 140, 160],
    sun: [0.8, 0.1, 0.9], density: 0.1, zoom: 1.3, pan: 36, at: [0.1, 0.27, 0.43, 0.6, 0.76, 0.92], link: true, mode: MODE.plain,
  },
  lookout: {
    time: "03:00", caption: "Two towers talk, sealed end to end",
    sky: [[6, 4, 16], [14, 10, 34], [36, 18, 62], [86, 30, 88], [158, 52, 104], [232, 110, 130]],
    near: [8, 5, 16], mid: [20, 11, 36], far: [40, 18, 58], edge: [70, 28, 70],
    win: [120, 60, 110], lit: [255, 138, 160], streak: [232, 90, 140],
    sun: [0.5, 0.02, 0.7], density: 0.06, zoom: 1.45, pan: 45, at: [0.2, 0.8], link: true, mode: MODE.plain,
  },
  gdc: {
    time: "04:10", caption: "Each window holds a level, not a bit",
    sky: [[10, 10, 13], [22, 22, 28], [44, 44, 52], [78, 78, 88], [122, 122, 132], [184, 184, 190]],
    near: [10, 10, 13], mid: [22, 22, 27], far: [38, 38, 45], edge: [70, 70, 78],
    win: [130, 130, 138], lit: [236, 231, 220], streak: [170, 170, 176],
    sun: [0.66, 0.05, 0.8], density: 0.07, zoom: 1.5, pan: 54, at: [0.12, 0.32, 0.54, 0.74, 0.92], link: false, mode: MODE.levels,
  },
  tasx: {
    time: "05:05", caption: "A new tower, once it is approved",
    sky: [[16, 22, 52], [34, 44, 88], [78, 76, 124], [146, 110, 138], [222, 156, 140], [255, 208, 160]],
    near: [12, 14, 32], mid: [32, 36, 68], far: [66, 62, 100], edge: [92, 82, 110],
    win: [240, 190, 150], lit: [255, 220, 150], streak: [222, 156, 140],
    sun: [0.24, 0.06, 1.1], density: 0.1, zoom: 1.45, pan: 63, at: [0.3, 0.68], link: true, mode: MODE.build,
  },
  dawn: {
    time: "05:58", caption: "Everything is still running",
    sky: [[38, 66, 118], [84, 108, 158], [156, 140, 172], [236, 166, 150], [255, 204, 150], [255, 238, 200]],
    near: [22, 20, 40], mid: [66, 56, 94], far: [132, 102, 134], edge: [150, 110, 120],
    win: [255, 214, 160], lit: GOLD, streak: [255, 190, 150],
    sun: [0.7, 0.12, 1.6], density: 0.06, zoom: 1, pan: 70, at: [0.16, 0.42, 0.7, 0.94], link: true, mode: MODE.dark,
  },
  atlas: {
    time: "00:00", caption: "Seven systems, one city", sky: NIGHT,
    near: [6, 8, 22], mid: [12, 18, 46], far: [22, 34, 72], edge: [40, 56, 84],
    win: [90, 116, 150], lit: GOLD, streak: [110, 140, 180],
    sun: [0.5, 0.05, 1], density: 0.12, zoom: 1, pan: 24, at: [0.07, 0.21, 0.35, 0.5, 0.65, 0.79, 0.93], link: true, mode: MODE.plain,
  },
  record: {
    time: "19:20", caption: "Three years, one developer",
    sky: [[14, 14, 44], [36, 26, 78], [92, 42, 98], [176, 72, 92], [240, 132, 92], [255, 200, 130]],
    near: [12, 10, 24], mid: [32, 20, 50], far: [70, 34, 74], edge: [90, 46, 66],
    win: [255, 176, 110], lit: GOLD, streak: [240, 132, 92],
    sun: [0.74, 0.06, 1.2], density: 0.18, zoom: 1.15, pan: 31, at: [0.3, 0.55, 0.82], link: true, mode: MODE.dark,
  },
  blackout: {
    time: "--:--", caption: "No power on this street",
    sky: [[6, 6, 9], [12, 12, 17], [22, 22, 30], [36, 36, 46], [56, 56, 68], [88, 88, 98]],
    near: [7, 7, 10], mid: [13, 13, 18], far: [22, 22, 29], edge: [34, 34, 42],
    win: [70, 70, 80], lit: GOLD, streak: [80, 80, 92],
    sun: [0.6, 0.02, 0.6], density: 0, zoom: 1.4, pan: 12, at: [0.62], link: false, mode: MODE.windows,
  },
} satisfies Record<string, Scene>;

export type SceneId = keyof typeof scenes;
export const isScene = (s: string | undefined): s is SceneId => !!s && s in scenes;

/* ------------------------------------------------------------------ skyline */

/** Deterministic 0–1 noise, so the city is the same city on every visit. */
const H = (a: number, b = 0) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

type Tower = { x: number; w: number; h: number; roof: number };

const row = (seed: number, count: number, min: number, max: number) => {
  const towers: Tower[] = [];
  let x = 0;
  for (let i = 0; i < count; i++) {
    const w = 0.5 + H(i, seed) * 1.1;
    towers.push({ x, w, h: min + (max - min) * H(i, seed + 1) ** 1.8, roof: H(i, seed + 2) });
    x += w + (H(i, seed + 3) < 0.3 ? 0.35 : 0);
  }
  return { towers, len: x };
};

/** Far, middle, near. The near row has 71 towers: TableFox's 71 tables. */
const ROWS = [row(11, 60, 0.1, 0.34), row(23, 50, 0.1, 0.46), row(37, 71, 0.12, 0.6)];
const DEPTH = [1, 1.35, 1.75];

export type Skyline = {
  /** RGBA texels, `width` × 6: rows 0–2 height/id/offset/lit, rows 3–5 tower width */
  data: Uint8Array;
  width: number;
  len: [number, number, number];
  pan: [number, number, number];
  /** the towers this scene is about: column in the near row, roof height */
  lit: { x: number; h: number }[];
};

export function skyline(s: Scene, gw: number, gh: number): Skyline {
  const unit = Math.max(gw, 170) * 0.026 * s.zoom;
  const u = DEPTH.map((d) => unit * d);
  const len = ROWS.map((r, i) => Math.ceil(r.len * u[i])) as Skyline["len"];
  const pan = u.map((k, i) => Math.round((s.pan * k) / (3 - i * 0.6))) as Skyline["pan"];
  const width = Math.max(...len);
  const data = new Uint8Array(width * 6 * 4);

  // Nearest unused near-row tower to each requested screen position.
  const near = ROWS[2].towers;
  const centre = (t: Tower) => (((t.x + t.w / 2) * u[2] - pan[2]) % len[2] + len[2]) % len[2];
  const picked: number[] = [];
  for (const f of s.at) {
    let best = -1, dist = Infinity;
    near.forEach((t, i) => {
      const d = Math.abs(centre(t) - f * gw);
      if (d < dist && !picked.includes(i) && t.w > 0.7) [best, dist] = [i, d];
    });
    picked.push(best);
  }

  const lit: Skyline["lit"] = [];
  ROWS.forEach((r, li) =>
    r.towers.forEach((t, i) => {
      const mark = li === 2 ? picked.indexOf(i) + 1 : 0;
      // a tower the scene is about has to clear its neighbours
      const share = mark ? 0.44 + H(i, 91) * 0.2 : t.h;
      const top = Math.min(250, share * gh * 0.62);
      const x0 = Math.round(t.x * u[li]);
      const w = Math.max(3, Math.round(t.w * u[li]));
      const mast = !mark && t.roof > 0.7;
      if (mark) lit[mark - 1] = { x: x0 + w / 2, h: top };
      for (let j = 0; j < w && x0 + j < len[li]; j++) {
        let h = top;
        if (mast) h = j === w >> 1 ? top * 1.2 : Math.abs(j - w / 2) < w / 4 ? top : top * 0.86;
        else if (!mark && t.roof > 0.5) h = top * (1 - (0.12 * j) / w);
        data.set([Math.min(255, h), i, Math.min(255, j), mark], (li * width + x0 + j) * 4);
        data[((li + 3) * width + x0 + j) * 4] = Math.min(255, w);
      }
    }),
  );
  return { data, width, len, pan, lit };
}
