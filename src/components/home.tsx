import Link from "next/link";
import Axon from "@/components/Axon";
import { Anno, Callouts, Figure, TitleBlock } from "@/components/sheet";
import { featured } from "@/lib/projects";
import { endpoints, identity, proof, stats, summary, thesis } from "@/lib/resume";

/** The delivery loop he actually owns — drawn, and listed, from one array. */
const SPINE = {
  nodes: [
    { label: "Design", sub: "requirements straight from the operator" },
    { label: "API", sub: "FastAPI · Node · REST, Pydantic-validated" },
    { label: "Schema", sub: "PostgreSQL · indexes · RBAC", hot: true },
    { label: "CI/CD", sub: "GitLab pipelines, tests as the gate" },
    { label: "Deploy", sub: "Linux VPS, owned end to end", hot: true },
  ],
  note: "Sole technical point of contact for two years — the same person writes the migration and takes the call when it breaks.",
};

export default function Home() {
  return (
    <>
      {/* ============ 00 · the sheet a recruiter lands on ============ */}
      <section
        aria-labelledby="overview-h"
        className="relative border-b border-rule"
      >
        <div
          aria-hidden="true"
          className="sheet-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_90%_70%_at_50%_0%,#000_10%,transparent_75%)]"
        />
        <div className="relative mx-auto grid w-full max-w-[1600px] gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="min-w-0">
            <Anno index="00" tone="signal">
              General arrangement
            </Anno>

            <h1 id="overview-h" className="mt-7">
              <span className="block text-[clamp(2.6rem,min(8.2vw,11svh),6.5rem)] text-graphite">
                {identity.role}
              </span>
              <span className="block text-[clamp(2.6rem,min(8.2vw,11svh),6.5rem)] text-lead">
                {identity.specialism}
              </span>
            </h1>

            <p className="anno mt-6 text-blueprint">{identity.tagline}</p>

            {/* Above the fold: years, ownership, location. */}
            <dl className="mt-9 grid max-w-2xl grid-cols-2 gap-px sm:grid-cols-4">
              {[
                { k: "Experience", v: "3 years" },
                { k: "Role", v: "Sole developer" },
                { k: "Based", v: identity.location },
                { k: "Open to", v: identity.openTo },
              ].map((c) => (
                <div key={c.k} className="wash px-4 py-3">
                  <dt className="anno-sm text-lead">{c.k}</dt>
                  <dd className="mt-1.5 font-mono text-xs text-graphite">{c.v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-9 max-w-2xl text-lg leading-relaxed text-lead">{summary}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={`mailto:${identity.email}`} className="pill pill-primary">
                {identity.email}
              </a>
              <Link href="/work" className="pill pill-ghost">
                Seven systems, drawn →
              </Link>
            </div>
          </div>

          {/* The title block, then the three lines a skimmer should leave with. */}
          <div className="space-y-10 lg:justify-self-end">
            <TitleBlock
              title="Drawn by"
              sheet="00 / 03"
              rows={[
                { k: "Name", v: identity.name },
                { k: "Discipline", v: "Backend" },
                { k: "Employer", v: identity.employer },
                { k: "Since", v: identity.since },
                { k: "Location", v: identity.location },
                { k: "Status", v: "Open to offers" },
              ]}
            />

            <div className="w-full max-w-sm">
              <p className="anno mb-4 text-graphite">Selected proof</p>
              <dl className="space-y-px">
                {proof.map((p) => (
                  <div key={p.k} className="wash px-4 py-3.5">
                    <dt className="anno-sm text-signal">{p.k}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-lead">{p.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ============ the thesis + the delivery loop ============ */}
      <section aria-labelledby="thesis-h" className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-[1600px] gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:py-24">
          <div className="min-w-0">
            <Anno index="01" tone="blueprint">
              Design intent
            </Anno>
            <h2
              id="thesis-h"
              className="mt-7 max-w-[16ch] text-[clamp(2rem,5.2vw,3.75rem)] text-graphite"
            >
              Everything here runs when nobody is watching.
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-lead">{thesis}</p>

            <div className="mt-10">
              <p className="anno mb-4">Delivery loop · owned end to end</p>
              <Callouts nodes={SPINE.nodes} note={SPINE.note} />
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <Axon flow={SPINE} />
          </div>
        </div>
      </section>

      {/* ============ the figures ============ */}
      <section aria-labelledby="figures-h" className="border-b border-rule">
        <div className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 lg:py-20">
          <Anno index="02" tone="signal">
            Schedule of quantities
          </Anno>
          <h2 id="figures-h" className="sr-only">
            Key figures
          </h2>
          <dl className="mt-10 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="wash flex flex-col px-6 py-8">
                {/* dt first, then both dds — axe's definition-list rule, and the
                    reading order a screen reader wants. Visual order via flex. */}
                <dt className="anno order-2 mt-5 text-graphite">{s.label}</dt>
                <dd className="order-1 font-display text-[clamp(2.75rem,6vw,4.5rem)] leading-none text-graphite">
                  <Figure value={s.value} prefix={s.prefix} suffix={s.suffix} />
                </dd>
                <dd className="order-3 mt-2 text-sm leading-relaxed text-lead">{s.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============ the sheet set ============ */}
      <section aria-labelledby="systems-h" className="border-b border-rule">
        <div className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Anno index="03" tone="blueprint">
                Sheet set
              </Anno>
              <h2
                id="systems-h"
                className="mt-6 text-[clamp(2rem,5vw,3.5rem)] text-graphite"
              >
                Five systems, in detail
              </h2>
            </div>
            <Link href="/work" className="pill pill-ghost">
              All seven →
            </Link>
          </div>

          <ul className="mt-12 space-y-px">
            {featured.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  className="wash wash-hover group grid items-center gap-6 px-5 py-7 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-7"
                >
                  <span className="anno fig text-lead group-hover:text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-display text-2xl text-graphite sm:text-3xl">
                        {p.name}
                      </span>
                      <span className="anno text-blueprint">{p.status}</span>
                    </span>
                    <span className="anno mt-2.5 block text-lead">{p.kind}</span>
                    <span className="mt-3 block max-w-2xl text-base leading-relaxed text-lead">
                      {p.hook}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="anno text-lead transition-transform duration-150 group-hover:translate-x-1 group-hover:text-signal"
                  >
                    Open sheet →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ contact ============ */}
      <section aria-labelledby="contact-h">
        <div className="mx-auto w-full max-w-[1600px] px-5 py-20 sm:px-8 lg:py-28">
          <Anno index="04" tone="signal">
            Issued to
          </Anno>
          <h2
            id="contact-h"
            className="mt-7 max-w-[14ch] text-[clamp(2.2rem,6.5vw,5rem)] text-graphite"
          >
            Hiring a backend engineer?
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-lead">
            Open to backend and GenAI roles in Bengaluru or remote. The fastest route is email.
          </p>

          <ul className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {endpoints.map((e) => (
              <li key={e.label}>
                <a
                  href={e.href}
                  className="wash wash-hover block px-5 py-6"
                  {...(e.proto === "HTTPS"
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="anno-sm text-lead">{e.label}</span>
                  <span className="mt-2.5 block break-words font-mono text-sm text-graphite">
                    {e.value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
