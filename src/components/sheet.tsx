"use client";

/**
 * Sheet furniture: the things every drawing sheet carries (design-system.md §3).
 * A frame, a title block, a dimension figure that counts up, and the numbered
 * callout rows the leader lines in Axon.tsx point at.
 */

import { useEffect, useRef, useState } from "react";
import { useDrawn } from "@/lib/useDrawn";

/* ------------------------------------------------------------------ */

/** The uppercase mono strip that sits above a block: `02 ── // PIPELINE`. */
export function Anno({
  index,
  children,
  tone = "lead",
}: {
  index?: string;
  children: React.ReactNode;
  tone?: "lead" | "blueprint" | "signal";
}) {
  const color =
    tone === "blueprint"
      ? "text-blueprint"
      : tone === "signal"
        ? "text-signal"
        : "text-lead";
  return (
    <p className={`anno flex items-center gap-3 ${color}`}>
      {index ? <span className="fig">{index}</span> : null}
      <span aria-hidden="true" className="h-px w-8 bg-rule-hi" />
      <span>{children}</span>
    </p>
  );
}

/* ------------------------------------------------------------------ */

/**
 * A figure that rolls up to its value when it scrolls in.
 *
 * Ported from React Bits' CountUp: the easing and the "settle on the real
 * number" behaviour, without pulling in motion/react. The real value is always
 * in the DOM for screen readers (§6) — only the visible span animates, so a
 * figure caught mid-count never reads as a wrong number.
 */
export function Figure({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const { ref, drawn } = useDrawn<HTMLSpanElement>();
  const [shown, setShown] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    if (!drawn) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf.current = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(raf.current);
    }
    const DURATION = 900;
    const start = performance.now();
    // ease-out-quart, matching --ease-in-draft closely enough at this length.
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setShown(Math.round(value * (1 - Math.pow(1 - t, 4))));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [drawn, value]);

  return (
    <span ref={ref} className={`fig ${className}`}>
      <span aria-hidden="true">
        {prefix}
        {shown}
        {suffix}
      </span>
      <span className="sr-only">{`${prefix}${value}${suffix}`}</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */

export type TitleBlockRow = { k: string; v: string };

/**
 * The block in the corner of every real drawing. Square, bordered — one of the
 * two places on the site where a border is honest (§5).
 */
export function TitleBlock({
  title,
  rows,
  sheet,
}: {
  title: string;
  rows: TitleBlockRow[];
  sheet?: string;
}) {
  return (
    <div className="framed wash w-full max-w-sm">
      <div className="flex items-baseline justify-between gap-4 border-b border-rule px-4 py-3">
        <p className="anno-sm text-graphite">{title}</p>
        {sheet ? <p className="anno-sm fig text-lead">{sheet}</p> : null}
      </div>
      <dl className="grid grid-cols-2">
        {rows.map((r, i) => (
          <div
            key={r.k}
            className={`px-4 py-2.5 ${i % 2 === 0 ? "border-r border-rule" : ""} ${
              i < rows.length - 2 ? "border-b border-rule" : ""
            }`}
          >
            <dt className="anno-sm text-lead">{r.k}</dt>
            <dd className="fig mt-1 font-mono text-xs text-graphite">{r.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/**
 * The callout list beside a drawing. Numbers match the leader pins in Axon.tsx,
 * and this list is also the accessible reading of the assembly (§6) — which is
 * why it is an ordered list and not a grid of cards.
 */
export function Callouts({
  nodes,
  note,
}: {
  nodes: { label: string; sub: string; hot?: boolean }[];
  note?: string;
}) {
  const { ref, drawn } = useDrawn<HTMLDivElement>();
  return (
    <div ref={ref} data-drawn={drawn || undefined}>
      <ol className="space-y-px">
        {nodes.map((n, i) => (
          <li
            key={n.label}
            className="wash wash-hover fade-up flex items-start gap-4 px-4 py-3"
            style={{ transitionDelay: `${160 + i * 80}ms` }}
          >
            <span className={`pin mt-0.5 ${n.hot ? "pin-hot" : ""}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-sm text-graphite">{n.label}</span>
              <span className="mt-1 block text-sm text-lead">{n.sub}</span>
            </span>
          </li>
        ))}
      </ol>
      {note ? (
        <p
          className="fade-up mt-4 border-l-2 border-blueprint pl-4 text-sm text-lead"
          style={{ transitionDelay: `${200 + nodes.length * 80}ms` }}
        >
          {note}
        </p>
      ) : null}
    </div>
  );
}
