"use client";

/** The top letterbox bar. The bottom one is the subtitle bar in City.tsx. */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { identity } from "@/lib/resume";

const PAGES = [
  { href: "/work", label: "Work" },
  { href: "/record", label: "Record" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-black">
      <div className="wrap flex h-14 items-center justify-between gap-4">
        <Link href="/" className="inline-flex min-h-11 items-center gap-3">
          <strong className="font-semibold">{identity.name}</strong>
          <span className="hidden text-dim md:inline">{identity.role}</span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 sm:gap-7">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} aria-current={pathname.startsWith(p.href) ? "page" : undefined} className="link inline-flex min-h-11 items-center">
              {p.label}
            </Link>
          ))}
          <a href={`mailto:${identity.email}`} className="link inline-flex min-h-11 items-center text-lit">
            Hire me
          </a>
        </nav>
      </div>
    </header>
  );
}
