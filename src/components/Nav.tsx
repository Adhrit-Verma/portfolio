"use client";

/**
 * The sheet header. It reads like the top edge of a drawing: who drew it, what
 * set this sheet belongs to, and which sheet you are on.
 *
 * Recruiter-first (design-system.md): the role sits in the header on every
 * page, so it is never more than a glance away.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { identity } from "@/lib/resume";

const SHEETS = [
  { href: "/", label: "Overview", no: "00" },
  { href: "/work", label: "Systems", no: "01" },
  { href: "/record", label: "Record", no: "02" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-ground/92 backdrop-blur-none">
      <div className="mx-auto flex h-14 w-full max-w-[1600px] items-center gap-6 px-5 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-3">
          <span className="font-mono text-sm tracking-[0.14em] text-graphite">
            {identity.handle}
          </span>
          <span className="anno hidden sm:inline">{identity.role}</span>
        </Link>

        <nav aria-label="Sheets" className="ml-auto flex items-center gap-1">
          {SHEETS.map((s) => {
            const active =
              s.href === "/" ? pathname === "/" : pathname.startsWith(s.href);
            return (
              <Link
                key={s.href}
                href={s.href}
                aria-current={active ? "page" : undefined}
                className={`anno flex items-center gap-2 px-2 py-2 transition-colors duration-150 sm:px-3 ${
                  active ? "text-graphite" : "text-lead hover:text-graphite"
                }`}
              >
                {/* The sheet number is drawing furniture — first thing to go
                    when the row has to fit a 390px phone. */}
                <span className={`fig hidden sm:inline ${active ? "text-signal" : "text-lead"}`}>
                  {s.no}
                </span>
                <span>{s.label}</span>
              </Link>
            );
          })}
          <a
            href={`mailto:${identity.email}`}
            className="pill pill-primary ml-2 hidden sm:inline-flex"
          >
            Hire me
          </a>
        </nav>
      </div>
    </header>
  );
}
