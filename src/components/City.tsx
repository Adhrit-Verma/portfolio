"use client";

/**
 * Signal City — the drawing half. One fixed canvas in the root layout, behind
 * every page, so navigating never restarts the film: it melts to the next scene.
 *
 * The sections drive it. Any `[data-scene]` element is a window onto the city;
 * the one filling most of the viewport wins. When that changes, the picture
 * drains downward, the scene swaps at the bottom of the melt, and it climbs back
 * up. The winning section gets `data-on`, which is what fires its title's
 * slice-in (globals.css), so picture and type cut together.
 *
 * Cost: the shader runs at one fragment per dither cell (about 480 × 270), and
 * the browser scales it up with `image-rendering: pixelated`. When no scene is
 * on screen nothing is drawn at all.
 */

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { type SceneId, type Skyline, isScene, scenes, skyline } from "@/lib/city";

const VERT = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0, 1); }`;

const FRAG = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D map;
uniform vec2 grid;
uniform float t, melt, horizon, density;
uniform vec3 sky[6], near, mid, far, edge, win, lit, streak, sun;
uniform ivec3 pan, len;
uniform int mode;
out vec4 color;

const vec3 GROUND = vec3(11., 9., 15.);
const vec3 RED = vec3(255., 74., 52.);

float H(int a, int b){
  uint x = uint(a) * 1597334677u ^ uint(b) * 3812015801u;
  x ^= x >> 15; x *= 2246822519u; x ^= x >> 13; x *= 3266489917u; x ^= x >> 16;
  return float(x) / 4294967295.;
}
float bayer(ivec2 p){
  int v = 0;
  for (int i = 0; i < 3; i++) { int x = (p.x >> i) & 1, y = (p.y >> i) & 1; v = v * 4 + ((x ^ y) << 1) + y; }
  return (float(v) + .5) / 64.;
}

void main(){
  ivec2 p = ivec2(int(gl_FragCoord.x), int(grid.y) - 1 - int(gl_FragCoord.y));
  float B = bayer(p & 7);
  float x = float(p.x), y = float(p.y), sx = sun.x * grid.x, sy = horizon - sun.y * grid.y;
  // the melt: each pair of columns drains at its own speed
  float yy = max(0., y - melt * (.15 + H(p.x >> 1, 71) * 1.1) * grid.y * (.3 + .7 * y / grid.y));
  vec3 c;

  if (yy < horizon) {
    float up = horizon - yy;
    int hit = -1; ivec4 cell = ivec4(0); int col = 0;
    for (int i = 2; i >= 0; i--) {
      col = (p.x + pan[i]) % len[i];
      cell = ivec4(texelFetch(map, ivec2(col, i), 0) * 255. + .5);
      if (up < float(cell.r)) { hit = i; break; }
    }
    bool star = hit == 2 && cell.a > 0 && mode != 6;
    int w = star ? int(texelFetch(map, ivec2(col, 5), 0).r * 255. + .5) : 0;
    int v = int(up), o = cell.b;

    // build: the second tower goes up floor by floor; above the last floor, scaffold
    bool scaffold = false;
    if (mode == 5 && star && cell.a == 2) {
      float done = clamp(fract(t / 11.) * 1.5, 0., 1.);
      if (up > float(cell.r) * done) {
        scaffold = o == 0 || o == w - 1 || v % 9 == 0 || (o + v) % 9 == 0;
        if (!scaffold) hit = -1;
      }
    }

    if (hit < 0) {
      float dx = (x - sx) / grid.x, dy = (yy - sy) / grid.y;
      float glow = exp(-(dx * dx * 7. + dy * dy * 16.)) * sun.z;
      float cloud = .4 * sin(yy * .16 + sin(x * .018 + t * .05) * 2.2) * sin(x * .012 + yy * .05);
      float k = clamp(pow(yy / horizon, 1.5) * 3.8 + glow + cloud * (.4 + glow), 0., 4.99);
      c = sky[int(k) + (fract(k) > B ? 1 : 0)];
    } else {
      c = hit == 2 ? near : hit == 1 ? mid : far;
      bool pane = v % 4 == 1 && o % 3 == 1;
      if (hit == 2 && float(cell.r) - up < 1.2) c = edge;
      if (scaffold) c = mix(near, lit, .55);
      else if (star && mode == 1) {
        // one window per tower, taking turns
        int bx = o - w / 3, by = v - cell.r * 3 / 5;
        if (bx >= 0 && bx < max(3, w / 4) && by >= 0 && by < 7) c = mix(near, lit, .35 + .65 * step(.15, fract(t * .11 + float(cell.a) * .25)));
        else if (pane) c = mix(near, win, .35);
      } else if (star && mode == 4) {
        // four brightness levels, which is what a GDC module stores
        ivec2 q = ivec2(o, v) / 5, r = ivec2(o, v) % 5;
        if (r.x < 4 && r.y < 4) c = mix(near, lit, floor(H(cell.g * 40 + q.x, q.y * 7 + int(t * .25 + H(q.x, q.y))) * 4.) / 3.);
      } else if (star) {
        vec3 glowing = mode == 3 && cell.a == 4 ? RED : lit;
        if (pane) c = glowing;
        else if (B < .28 + .1 * sin(t * 2. + float(cell.g))) c = mix(near, glowing, .55);
      } else if (pane && H(cell.g * 50 + o, v + hit * 9) < density * (hit == 2 ? 1. : .5)) c = win;
    }

    if (mode == 2) {
      // left of the beam has been fixed; right of it is still unreadable
      float beam = floor(grid.x * (.5 + .4 * sin(t * .35)));
      if (x > beam) c = mix(c, sky[2], .66);
      if (abs(x - beam) < 1.) c = lit;
    }
  } else {
    // below the street the city drains into data
    float q = y - horizon, f = 1. - q / (grid.y - horizon);
    c = GROUND;
    if (q >= pow(H(p.x, 9), 3.) * grid.y * .12) {
      float run = floor((y - t * (6. + H(p.x, 5) * 26.)) / (3. + H(p.x, 6) * H(p.x, 6) * 46.));
      bool on = H(p.x, int(run)) * (.45 + f * 1.15) * (.55 + H(p.x >> 1, 8) * .75) > .44 + (1. - f) * .22 && (p.y & 1) == 0;
      if (on) {
        float dx = (x - sx) / grid.x;
        c = mix(vec3(190., 184., 176.), streak, clamp(f * 1.5 - .45, 0., 1.) * (.3 + exp(-dx * dx * 9.) * .7)) * (.22 + f * .7);
      }
    }
  }
  color = vec4(c / 255., 1);
}`;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (k: number) => k * k * (3 - 2 * k);

function program(gl: WebGL2RenderingContext) {
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  const seen = new Map<string, WebGLUniformLocation | null>();
  return (name: string) => {
    if (!seen.has(name)) seen.set(name, gl.getUniformLocation(prog, name));
    return seen.get(name)!;
  };
}

export default function City() {
  const pathname = usePathname();
  const picture = useRef<HTMLCanvasElement>(null);
  const wires = useRef<HTMLCanvasElement>(null);
  const sections = useRef<HTMLElement[]>([]);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [hud, setHud] = useState<{ id: SceneId; show: boolean }>({ id: "dusk", show: false });

  // Each page brings its own sections; the loop below outlives them all.
  useEffect(() => {
    sections.current = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
  }, [pathname]);

  useEffect(() => {
    pausedRef.current = paused;
    document.documentElement.toggleAttribute("data-paused", paused);
  }, [paused]);

  useEffect(() => {
    const cv = picture.current!, over = wires.current!;
    const gl = cv.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
    const ink = over.getContext("2d");
    if (!gl || !ink) return; // the CSS sky behind the canvas stays (globals.css)

    let u = program(gl);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let P = 3, gw = 0, gh = 0, W = 0, HH = 0, dpr = 1;
    let id: SceneId | null = null, line: Skyline | null = null, dirty = true;
    let t = 0, since = 0, melt = 1, last = 0, raf = 0, shown = false;

    const resize = () => {
      W = window.innerWidth;
      // clientHeight of the fixed canvas (100lvh) ignores mobile URL-bar jitter
      HH = cv.parentElement!.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      P = Math.max(2, Math.round(W / 460));
      gw = Math.ceil(W / P);
      gh = Math.ceil(HH / P);
      [cv.width, cv.height] = [gw, gh];
      [cv.style.width, cv.style.height] = [`${gw * P}px`, `${gh * P}px`];
      [over.width, over.height] = [W * dpr, HH * dpr];
      gl.viewport(0, 0, gw, gh);
      if (id) load(id);
    };

    const load = (next: SceneId) => {
      id = next;
      const s = scenes[next];
      line = skyline(s, gw, gh);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, line.width, 6, 0, gl.RGBA, gl.UNSIGNED_BYTE, line.data);
      gl.uniform2f(u("grid"), gw, gh);
      gl.uniform1f(u("density"), s.density);
      gl.uniform3fv(u("sky"), s.sky.flat());
      gl.uniform3fv(u("sun"), s.sun);
      gl.uniform1i(u("mode"), s.mode);
      gl.uniform3iv(u("len"), line.len);
      for (const k of ["near", "mid", "far", "edge", "win", "lit", "streak"] as const) gl.uniform3fv(u(k), s[k]);
      dirty = true;
    };

    const draw = (shift: number) => {
      const s = scenes[id!], l = line!;
      const horizon = Math.round(gh * (W < 700 ? 0.46 : 0.57));
      const k = smooth(clamp(melt));
      const pan = l.pan.map((v, i) => (((v + Math.round(shift * gw * [0.03, 0.06, 0.1][i])) % l.len[i]) + l.len[i]) % l.len[i]);
      gl.uniform1f(u("t"), t);
      gl.uniform1f(u("melt"), k);
      gl.uniform1f(u("horizon"), horizon);
      gl.uniform3iv(u("pan"), pan);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      ink.setTransform(dpr, 0, 0, dpr, 0, 0);
      ink.clearRect(0, 0, W, HH);
      if (!s.link || k > 0.04) return;
      const pts = l.lit.map(({ x, h }) => {
        const c = (((x - pan[2]) % l.len[2]) + l.len[2]) % l.len[2];
        return [(c > l.len[2] - gw ? c - l.len[2] : c) * P, (horizon - h) * P - 10] as const;
      });
      ink.strokeStyle = ink.fillStyle = `rgb(${s.lit.map((v) => Math.round(v * 0.5 + 127)).join()})`;
      ink.lineWidth = 1.4;
      const reach = (pts.length - 1) * (still.matches ? 1 : clamp((since - 0.5) / 1.8));
      pts.forEach(([x, y], i) => {
        if (i > reach) return;
        ink.strokeRect(x - 7, y - 7, 14, 14);
        const to = pts[i + 1], part = clamp(reach - i);
        if (!to || !part) return;
        const at = (f: number) => [x + (to[0] - x) * f, y + (to[1] - y) * f] as const;
        ink.beginPath();
        ink.moveTo(x, y);
        ink.lineTo(...at(part));
        ink.stroke();
        if (part < 1) return;
        const [a, b] = at((t * 0.4 + i * 0.37) % 1);
        ink.fillRect(a - 3, b - 3, 6, 6);
      });
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 30) return; // 30 fps: the dither reads as film, not UI
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      const vh = window.innerHeight;
      let want: HTMLElement | null = null, most = 40, box: DOMRect | null = null;
      for (const el of sections.current) {
        const r = el.getBoundingClientRect();
        const seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
        if (seen > most) [want, most, box] = [el, seen, r];
      }
      const bar = most > vh * 0.35; // while the city moves on screen, so does its pause button
      const next = isScene(want?.dataset.scene) ? want.dataset.scene : null;
      if (bar !== shown && id) {
        shown = bar;
        setHud({ id, show: shown });
      }
      if (!next || !want || !box) return;

      const frozen = still.matches || pausedRef.current;
      const cut = () => {
        load(next);
        since = 0;
        want.toggleAttribute("data-on", true);
        for (const el of sections.current) if (el !== want) el.removeAttribute("data-on");
        setHud({ id: next, show: shown });
      };
      if (frozen) {
        if (id !== next) cut();
        else if (!dirty && melt === 0) return;
        melt = 0;
        since = 9;
        draw(0);
        dirty = false;
        return;
      }
      if (id === null) cut();
      else if (id !== next) {
        melt += dt / 0.4;
        if (melt >= 1) {
          melt = 1;
          cut();
        }
      } else melt = Math.max(0, melt - dt / 0.85);
      t += dt;
      since += dt;
      dirty = true;
      draw(-(box.top + box.height / 2 - vh / 2) / vh);
    };

    const lost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(raf); };
    const back = () => { u = program(gl); resize(); raf = requestAnimationFrame(tick); };
    const wake = () => { dirty = true; };
    resize();
    raf = requestAnimationFrame(tick);
    const watch = new ResizeObserver(resize);
    watch.observe(cv.parentElement!);
    cv.addEventListener("webglcontextlost", lost);
    cv.addEventListener("webglcontextrestored", back);
    still.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(raf);
      watch.disconnect();
      cv.removeEventListener("webglcontextlost", lost);
      cv.removeEventListener("webglcontextrestored", back);
      still.removeEventListener("change", wake);
    };
  }, []);

  const s = scenes[hud.id];
  return (
    <>
      <div className="city" aria-hidden="true">
        <canvas ref={picture} />
        <canvas ref={wires} />
      </div>
      <div className="subtitle-bar" data-show={hud.show || undefined}>
        <p aria-hidden="true">
          <span className="tabular-nums">{s.time}</span>
          <span>{s.caption}</span>
        </p>
        <button type="button" aria-pressed={paused} onClick={() => setPaused((v) => !v)}>
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> background motion</span>
        </button>
      </div>
    </>
  );
}
