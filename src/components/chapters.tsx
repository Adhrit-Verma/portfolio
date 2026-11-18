import Link from "next/link";
import { Anno } from "@/components/sheet";
import {
  GITHUB,
  LINKEDIN,
  credentials,
  endpoints,
  identity,
  profileTraits,
  skillModules,
  summary,
} from "@/lib/resume";

/* ---------------------------------------------------------------- */

export function Profile() {
  return (
    <section id="profile" aria-labelledby="profile-h" className="scroll-mt-20">
      <Anno index="01" tone="signal">
        Profile
      </Anno>
      <h2 id="profile-h" className="mt-7 text-[clamp(2.4rem,7vw,5rem)] text-graphite">
        {identity.name}
      </h2>
      <p className="anno mt-5 text-blueprint">
        {identity.role} · {identity.specialism}
      </p>
      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-lead">{summary}</p>

      <dl className="mt-10 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
        {profileTraits.map((t) => (
          <div key={t.k} className="wash px-5 py-5">
            <dt className="anno-sm text-lead">{t.k}</dt>
            <dd className="mt-2 font-mono text-sm text-graphite">{t.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------------------------------------------------------------- */

export function AccessPanel() {
  return (
    <section id="access" aria-labelledby="access-h" className="mt-24 scroll-mt-20">
      <Anno index="02" tone="blueprint">
        Toolkit
      </Anno>
      <h2 id="access-h" className="mt-6 text-[clamp(1.8rem,4.5vw,3rem)] text-graphite">
        What I build with
      </h2>
      <div className="mt-10 grid gap-px md:grid-cols-2">
        {skillModules.map((m) => (
          <div key={m.id} className="wash px-6 py-6">
            <div className="flex items-baseline gap-3">
              <span className="anno-sm fig text-lead">{m.id}</span>
              <h3 className="anno text-graphite">{m.title}</h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {m.items.map((it) => (
                <li
                  key={it}
                  className="border border-rule px-2.5 py-1.5 font-mono text-xs text-lead"
                >
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */

export function Credentials() {
  return (
    <section id="creds" aria-labelledby="creds-h" className="mt-24 scroll-mt-20">
      <Anno index="04" tone="blueprint">
        Credentials
      </Anno>
      <h2 id="creds-h" className="mt-6 text-[clamp(1.8rem,4.5vw,3rem)] text-graphite">
        Education and certification
      </h2>
      <ul className="mt-10 space-y-px">
        {credentials.map((c) => (
          <li
            key={c.title}
            className="wash grid gap-x-6 gap-y-2 px-6 py-6 md:grid-cols-[10rem_minmax(0,1fr)_auto] md:items-baseline"
          >
            <span className="anno-sm text-lead">{c.kind}</span>
            <span className="min-w-0">
              <span className="block font-display text-xl text-graphite">{c.title}</span>
              <span className="mt-1.5 block text-sm text-lead">
                {c.org}
                {c.place ? ` · ${c.place}` : ""}
                {c.detail ? ` · ${c.detail}` : ""}
              </span>
            </span>
            <span className="anno fig whitespace-nowrap text-blueprint">{c.period}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------- */

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto grid w-full max-w-[1600px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="font-mono text-sm tracking-[0.14em] text-graphite">{identity.handle}</p>
          <p className="anno mt-3">
            {identity.role} · {identity.location} · open to {identity.openTo}
          </p>
          <p className="anno mt-5 text-lead">
            Drawn in Next.js. No analytics, no trackers, no cookies.
          </p>
        </div>
        <nav aria-label="Elsewhere" className="flex flex-wrap gap-2">
          {endpoints.map((e) => (
            <a
              key={e.label}
              href={e.href}
              className="pill pill-ghost"
              {...(e.href === LINKEDIN || e.href === GITHUB
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {e.label}
            </a>
          ))}
          <Link href="/work" className="pill pill-ghost">
            Systems
          </Link>
        </nav>
      </div>
    </footer>
  );
}
