"use client";

/**
 * The exploded axonometric. design-system.md §3 and §4.
 *
 * Takes a project's `flow` straight from projects.ts — the written steps and
 * the drawn parts are the same array, so they cannot drift.
 *
 * The finished drawing is what the markup renders. `draw-on` and `fade-up` in
 * globals.css are inert until `data-drawn` flips, and both are no-ops under
 * reduced motion, so without JS (or with motion off) a reader gets the complete
 * assembly at full opacity (§6).
 */

import { assembly, path, polylineLength } from "@/lib/draw";
import { useDrawn } from "@/lib/useDrawn";
import type { Project } from "@/lib/projects";

type Props = {
  flow: Project["flow"];
  className?: string;
};

export default function Axon({ flow, className }: Props) {
  const { ref, drawn } = useDrawn<HTMLDivElement>();
  const nodes = flow.nodes;
  const a = assembly(nodes.length);

  const axisLen = polylineLength(a.axis.from, a.axis.to);
  const dimLen = polylineLength(a.dimension.from, a.dimension.to);

  return (
    <div ref={ref} data-drawn={drawn || undefined} className={className}>
      <svg
        viewBox={a.viewBox}
        className="h-auto w-full overflow-visible"
        aria-hidden="true"
        focusable="false"
      >
        {/* --- construction: the explode axis the parts separate along --- */}
        <path
          d={path(a.axis.from, a.axis.to)}
          className="draw-on"
          style={{ "--len": axisLen } as React.CSSProperties}
          stroke="var(--color-rule-hi)"
          strokeWidth="var(--lw-construction)"
          strokeDasharray="2 4"
          fill="none"
        />

        {/* --- overall dimension, left of the stack --- */}
        <g
          className="draw-on"
          style={{ "--len": dimLen + 24, transitionDelay: "500ms" } as React.CSSProperties}
          stroke="var(--color-blueprint)"
          strokeWidth="var(--lw-construction)"
          fill="none"
        >
          <path d={path(a.dimension.from, a.dimension.to)} />
          <path
            d={path(
              [a.dimension.from[0] - a.dimension.tick, a.dimension.from[1]],
              [a.dimension.from[0] + a.dimension.tick, a.dimension.from[1]],
            )}
          />
          <path
            d={path(
              [a.dimension.to[0] - a.dimension.tick, a.dimension.to[1]],
              [a.dimension.to[0] + a.dimension.tick, a.dimension.to[1]],
            )}
          />
        </g>
        {/* The dimension carries no figure: the numbered callouts already say
            how many steps there are, and a rotated label here collided with the
            assembly at every aspect ratio. The line alone reads as the span. */}

        {/* --- the parts, drawn top to bottom so each sits over the last --- */}
        {a.parts.map((part, i) => {
          const node = nodes[i];
          const hot = Boolean(node.hot);
          const leaderLen = polylineLength(part.leader.from, part.leader.elbow, part.leader.to);
          const delay = 120 + i * 90;

          return (
            <g key={node.label}>
              <g
                className="fade-up"
                style={{ transitionDelay: `${delay}ms` }}
              >
                {/* Faces: one tone step apart, no outlines of their own (§5). */}
                <polygon
                  points={part.faces.front}
                  fill={hot ? "color-mix(in srgb, var(--color-signal) 16%, transparent)" : "color-mix(in srgb, var(--color-graphite) 4%, transparent)"}
                />
                <polygon
                  points={part.faces.right}
                  fill={hot ? "color-mix(in srgb, var(--color-signal) 9%, transparent)" : "color-mix(in srgb, var(--color-graphite) 2%, transparent)"}
                />
                <polygon
                  points={part.faces.top}
                  fill={hot ? "color-mix(in srgb, var(--color-signal) 26%, transparent)" : "color-mix(in srgb, var(--color-graphite) 7%, transparent)"}
                />
                <polygon
                  points={part.faces.outline}
                  fill="none"
                  stroke={hot ? "var(--color-signal)" : "var(--color-graphite)"}
                  strokeWidth={hot ? "var(--lw-cut)" : "var(--lw-visible)"}
                  strokeLinejoin="round"
                />
              </g>

              {/* Leader out to the gutter: elbow, never a diagonal into text. */}
              <path
                d={path(part.leader.from, part.leader.elbow, part.leader.to)}
                className="draw-on"
                style={
                  { "--len": leaderLen, transitionDelay: `${delay + 160}ms` } as React.CSSProperties
                }
                stroke={hot ? "var(--color-signal)" : "var(--color-rule-hi)"}
                strokeWidth="var(--lw-construction)"
                fill="none"
              />
              <circle
                cx={part.leader.from[0]}
                cy={part.leader.from[1]}
                r="2.5"
                className="fade-up"
                style={{ transitionDelay: `${delay + 160}ms` }}
                fill={hot ? "var(--color-signal)" : "var(--color-lead)"}
              />
              <text
                x={part.leader.to[0] + 8}
                y={part.leader.to[1] + 3.5}
                className="fade-up anno-sm fig"
                style={{ transitionDelay: `${delay + 240}ms` }}
                fill={hot ? "var(--color-signal)" : "var(--color-lead)"}
                fontSize="10"
                letterSpacing="1.2"
              >
                {String(i + 1).padStart(2, "0")}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
