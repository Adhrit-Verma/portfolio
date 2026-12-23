/**
 * The pieces every page is cut from (design-system.md §3):
 *   Shot    a window onto the city; the page is transparent here
 *   Ground  below street level: solid, dithered at the edge, where reading happens
 *   Title   type that arrives in displaced slices
 *   Steps   a pipeline drawn as the same wire that joins the towers
 */

import type { CSSProperties, ReactNode } from "react";
import type { SceneId } from "@/lib/city";
import type { Project } from "@/lib/projects";

export function Shot({ scene, short, children, ...rest }: { scene: SceneId; short?: boolean; children: ReactNode } & React.ComponentProps<"section">) {
  return (
    <section data-scene={scene} className={`shot ${short ? "shot-short" : ""}`} {...rest}>
      <div className="wrap w-full">{children}</div>
    </section>
  );
}

export function Ground({ children, last, ...rest }: { children: ReactNode; last?: boolean } & React.ComponentProps<"section">) {
  return (
    <section className={`ground ${last ? "ground-last" : ""}`} {...rest}>
      <div className="wrap">{children}</div>
    </section>
  );
}

/** Sideways offsets (in vw) the slices start from. Fixed, so server and client agree. */
const SLICES = [-9, 14, -4, 22, -17, 7, -24, 11, -6];

/**
 * `now` plays on load; otherwise the title plays when City.tsx marks its Shot
 * `data-on`, on the same frame the picture cuts. Sized so its longest word fits;
 * with `line`, the whole title sits on one line wherever that is still large.
 */
/** Archivo Black runs about 0.66em a capital; the spare em covers W and M in short words. */
const fit = (chars: number) => `${(88 / (chars * 0.66 + 1)).toFixed(1)}vw`;

export function Title({ children, as: Tag = "h2", now, id, line, max = "9rem" }: { children: string; as?: "h1" | "h2" | "p"; now?: boolean; id?: string; line?: boolean; max?: string }) {
  const longest = Math.max(...children.split(" ").map((w) => w.length));
  return (
    <Tag id={id} className={`title ${now ? "title-now" : ""} ${line ? "title-line" : ""}`} style={{ "--fit": fit(longest), "--fit-line": fit(children.length), "--max": max } as CSSProperties}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="slices">
        {SLICES.map((from, i) => {
          const n = SLICES.length;
          const top = i === 0 ? -10 : (i / n) * 100 - 0.3;
          const bottom = i === n - 1 ? -10 : 100 - ((i + 1) / n) * 100;
          return (
            <span key={i} style={{ clipPath: `inset(${top}% -20% ${bottom}% -20%)`, "--from": `${from}vw`, "--i": i } as CSSProperties}>
              {children}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}

/** Subtitle: a line of type on its own strip, so it reads over any picture. */
export const Sub = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`sub ${className}`}>
    <span>{children}</span>
  </p>
);

export function Steps({ flow }: { flow: Project["flow"] }) {
  const { nodes, loop, note } = flow;
  return (
    <>
      <ol className="steps" style={{ "--n": nodes.length } as CSSProperties}>
        {nodes.map((n) => (
          <li key={n.label} data-hot={n.hot || undefined}>
            <strong>{n.label}</strong>
            <span>{n.sub}</span>
          </li>
        ))}
      </ol>
      <p className="mt-8 max-w-[62ch] text-dim">
        {loop ? `${nodes[loop.from].label} loops back to ${nodes[loop.to].label} (${loop.label}). ` : ""}
        {note}
      </p>
    </>
  );
}
