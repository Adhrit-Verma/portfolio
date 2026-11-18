/**
 * The drawing. design-system.md §3.
 *
 * True isometric projection, in one place, so no two diagrams on the site can
 * disagree about which way is up. Everything here is pure: it takes numbers and
 * returns SVG path strings. No React, no DOM, no animation — those live in
 * Axon.tsx, which is the only consumer.
 *
 * Geometry is never authored by hand. An assembly is built from a project's
 * `flow.nodes` (projects.ts), so the written steps and the drawn slabs are the
 * same array and cannot drift apart.
 */

const COS30 = Math.cos(Math.PI / 6); // 0.8660254…
const SIN30 = 0.5;

export type Vec3 = { x: number; y: number; z: number };
export type Pt = readonly [number, number];

/** Isometric: +y is down on screen, so a smaller y draws higher. */
export function project({ x, y, z }: Vec3): Pt {
  return [(x - z) * COS30, y + (x + z) * SIN30];
}

const poly = (pts: Pt[]) => pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

export type SlabFaces = {
  /** Lit face — the one the light hits. */
  top: string;
  /** +x face, in shadow. */
  right: string;
  /** +z face, mid tone. */
  front: string;
  /** The silhouette, for the heavy visible-edge stroke. */
  outline: string;
  /** Centre of the top face, projected — where a leader line starts. */
  anchor: Pt;
};

/**
 * One part of the assembly, as the three faces an isometric view actually shows
 * (+y up, +x and +z toward the viewer). Drawn back-to-front by the caller.
 */
export function slab(c: Vec3, halfW: number, halfH: number, halfD: number): SlabFaces {
  const p = (dx: number, dy: number, dz: number) =>
    project({ x: c.x + dx, y: c.y + dy, z: c.z + dz });

  const tNW = p(-halfW, -halfH, -halfD);
  const tNE = p(+halfW, -halfH, -halfD);
  const tSE = p(+halfW, -halfH, +halfD);
  const tSW = p(-halfW, -halfH, +halfD);
  const bNE = p(+halfW, +halfH, -halfD);
  const bSE = p(+halfW, +halfH, +halfD);
  const bSW = p(-halfW, +halfH, +halfD);

  return {
    top: poly([tNW, tNE, tSE, tSW]),
    right: poly([tNE, tSE, bSE, bNE]),
    front: poly([tSW, tSE, bSE, bSW]),
    // Silhouette: around the top, down the right, along the bottom, back up the left.
    outline: poly([tNW, tNE, bNE, bSE, bSW, tSW]),
    anchor: project({ x: c.x, y: c.y - halfH, z: c.z }),
  };
}

export type AssemblyPart = {
  index: number;
  faces: SlabFaces;
  /** Where this part's leader line meets the callout gutter. */
  leader: { from: Pt; elbow: Pt; to: Pt };
};

export type Assembly = {
  parts: AssemblyPart[];
  /** Dashed centre line the parts explode along. */
  axis: { from: Pt; to: Pt };
  /** Overall dimension, drawn to the left of the stack. */
  dimension: { from: Pt; to: Pt; tick: number };
  viewBox: string;
};

export type AssemblyOpts = {
  /** Vertical gap between exploded parts, in model units. */
  gap?: number;
  halfW?: number;
  halfD?: number;
  halfH?: number;
  /** x of the callout gutter, in projected units. */
  gutter?: number;
};

/**
 * Stack `count` parts along the explode axis (Y), newest at the bottom, and run
 * a numbered leader out of each to a shared gutter on the right.
 *
 * The viewBox is measured from the real projected extents plus a margin, so a
 * two-step pipeline and an eight-step one both sit correctly on the sheet
 * without per-project tuning.
 */
export function assembly(count: number, opts: AssemblyOpts = {}): Assembly {
  // gap > halfD keeps the parts visibly separated: at 46 against a 62 half-depth
  // the slabs read as one solid, which is the opposite of an exploded view.
  const { gap = 68, halfW = 58, halfD = 58, halfH = 5, gutter = 150 } = opts;

  const span = (count - 1) * gap;
  const y0 = -span / 2;

  const parts: AssemblyPart[] = [];
  for (let i = 0; i < count; i += 1) {
    const faces = slab({ x: 0, y: y0 + i * gap, z: 0 }, halfW, halfH, halfD);
    // Leader leaves the part's right corner, turns once, then runs flat to the
    // gutter — the standard elbow, never a diagonal into the text.
    const from = project({ x: halfW, y: y0 + i * gap - halfH, z: 0 });
    const elbow: Pt = [from[0] + 26, from[1] - 13];
    parts.push({ index: i, faces, leader: { from, elbow, to: [gutter, elbow[1]] } });
  }

  const axis = {
    from: project({ x: 0, y: y0 - gap * 0.62, z: 0 }),
    to: project({ x: 0, y: y0 + span + gap * 0.62, z: 0 }),
  };

  const dimX = -halfW * COS30 - 54;
  const dimension = {
    from: [dimX, project({ x: 0, y: y0 - halfH, z: 0 })[1]] as Pt,
    to: [dimX, project({ x: 0, y: y0 + span + halfH, z: 0 })[1]] as Pt,
    tick: 6,
  };

  // Extents: the gutter on the right, the dimension line on the left, and the
  // axis top/bottom — plus a margin so strokes are never clipped.
  const m = 24;
  const minX = dimX - m;
  const maxX = gutter + m;
  const minY = Math.min(axis.from[1], dimension.from[1]) - m;
  const maxY = Math.max(axis.to[1], dimension.to[1]) + m;

  return {
    parts,
    axis,
    dimension,
    viewBox: `${minX.toFixed(1)} ${minY.toFixed(1)} ${(maxX - minX).toFixed(1)} ${(maxY - minY).toFixed(1)}`,
  };
}

/** `d` for a polyline through points — used for leaders and dimension lines. */
export function path(...pts: Pt[]): string {
  return pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
}

/**
 * Length of a polyline, so `--len` can seed stroke-dasharray for `draw-on`
 * without the client having to call getTotalLength() and force a layout.
 */
export function polylineLength(...pts: Pt[]): number {
  let total = 0;
  for (let i = 1; i < pts.length; i += 1) {
    total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  }
  return Math.ceil(total);
}
