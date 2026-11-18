import Image from "next/image";
import Link from "next/link";
import Axon from "@/components/Axon";
import { Anno, Callouts, TitleBlock } from "@/components/sheet";
import { identity } from "@/lib/resume";
import { projects } from "@/lib/projects";
import type { Project } from "@/lib/projects";

/** A measured comparison, drawn as paired bars rather than a chart library. */
function Bench({ bench }: { bench: NonNullable<Project["bench"]> }) {
  return (
    <div>
      <div className="anno flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="flex items-center gap-2 text-graphite">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-signal" />
          {bench.legend.a}
        </span>
        <span className="flex items-center gap-2 text-lead">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-rule-hi" />
          {bench.legend.b}
        </span>
      </div>

      <table className="mt-7 w-full border-collapse text-left">
        <caption className="sr-only">{bench.caption}</caption>
        <thead>
          <tr className="border-b border-rule">
            <th scope="col" className="anno pb-3 font-normal text-lead">
              Measure
            </th>
            <th scope="col" className="anno pb-3 text-right font-normal text-graphite">
              {bench.legend.a}
            </th>
            <th scope="col" className="anno pb-3 text-right font-normal text-lead">
              {bench.legend.b}
            </th>
          </tr>
        </thead>
        <tbody>
          {bench.rows.map((r) => {
            const max = Math.max(r.a, r.b) || 1;
            const better = r.lowerIsBetter ? r.a < r.b : r.a > r.b;
            return (
              <tr key={r.k} className="border-b border-rule align-middle">
                <th scope="row" className="py-5 pr-6 text-sm font-normal text-graphite">
                  {r.k}
                  <span aria-hidden="true" className="mt-3 block space-y-1.5">
                    <span className="block h-1.5 w-full bg-rule/60">
                      <span
                        className={`block h-full ${better ? "bg-signal" : "bg-rule-hi"}`}
                        style={{ width: `${(r.a / max) * 100}%` }}
                      />
                    </span>
                    <span className="block h-1.5 w-full bg-rule/60">
                      <span
                        className="block h-full bg-rule-hi"
                        style={{ width: `${(r.b / max) * 100}%` }}
                      />
                    </span>
                  </span>
                </th>
                <td className="fig py-5 text-right font-mono text-base text-graphite">
                  {r.a.toLocaleString()}
                  {r.unit}
                </td>
                <td className="fig py-5 text-right font-mono text-base text-lead">
                  {r.b.toLocaleString()}
                  {r.unit}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-lead">{bench.caption}</p>
    </div>
  );
}

export default function Dossier({ p }: { p: Project }) {
  const no = projects.findIndex((x) => x.slug === p.slug) + 1;
  const next = projects[no % projects.length];
  const external = p.url.startsWith("http") && !p.url.includes("github.com/Adhrit-Verma");

  return (
    <article className="mx-auto w-full max-w-[1600px] px-5 pb-20 pt-14 sm:px-8 lg:pb-28">
      {/* ---------- sheet head ---------- */}
      <header className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-16">
        <div className="min-w-0">
          <Anno index={String(no).padStart(2, "0")} tone="signal">
            {p.code} · {p.year}
          </Anno>
          <h1 className="mt-7 text-[clamp(2.6rem,9vw,6.5rem)] text-graphite">{p.name}</h1>
          <p className="anno mt-6 text-blueprint">{p.kind}</p>
          <p className="mt-7 max-w-2xl text-xl leading-relaxed text-graphite">{p.hook}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pill pill-primary"
            >
              {external ? "Visit the site" : "Read the repo"} ↗
            </a>
            <Link href="/work" className="pill pill-ghost">
              ← Sheet index
            </Link>
          </div>
        </div>

        <div className="lg:justify-self-end">
          <TitleBlock
            title={p.name}
            sheet={`${String(no).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`}
            rows={[
              { k: "Revision", v: p.status },
              { k: "Year", v: p.year },
              { k: "Code", v: p.code },
              { k: "Class", v: p.tier === "featured" ? "Current" : "Archive" },
              { k: "Drawn by", v: identity.name },
              { k: "Steps", v: String(p.flow.nodes.length) },
            ]}
          />
        </div>
      </header>

      {/* ---------- figures ---------- */}
      <section aria-labelledby={`${p.slug}-fig`} className="mt-16 border-t border-rule pt-10">
        <h2 id={`${p.slug}-fig`} className="sr-only">
          Measured figures
        </h2>
        <dl className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
          {p.metrics.map((m) => (
            <div key={m.k} className="wash px-5 py-6">
              <dd className="fig font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-none text-graphite">
                {m.v}
              </dd>
              <dt className="anno-sm mt-4 text-lead">{m.k}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- imagery, when there is any ---------- */}
      {p.shots.length > 0 ? (
        <section aria-labelledby={`${p.slug}-shots`} className="mt-20">
          <Anno index="A" tone="blueprint">
            As built
          </Anno>
          <h2 id={`${p.slug}-shots`} className="sr-only">
            Screenshots
          </h2>
          <div className="mt-8 space-y-10">
            {p.shots.map((s) => (
              <figure key={s.src}>
                <div className="framed overflow-hidden bg-ground-hi">
                  <Image
                    src={s.src}
                    width={s.w}
                    height={s.h}
                    alt={s.alt}
                    className="h-auto w-full"
                    sizes="(max-width: 1024px) 100vw, 1540px"
                  />
                </div>
                <figcaption className="anno mt-4 text-lead">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {/* ---------- problem / approach ---------- */}
      <section aria-labelledby={`${p.slug}-intent`} className="mt-20">
        <Anno index="B" tone="blueprint">
          Design intent
        </Anno>
        <h2 id={`${p.slug}-intent`} className="sr-only">
          Problem and approach
        </h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="anno mb-4 text-graphite">The problem</p>
            <p className="text-lg leading-relaxed text-lead">{p.problem}</p>
          </div>
          <div>
            <p className="anno mb-4 text-graphite">The approach</p>
            <p className="text-lg leading-relaxed text-lead">{p.approach}</p>
          </div>
        </div>
      </section>

      {/* ---------- the assembly ---------- */}
      <section aria-labelledby={`${p.slug}-assembly`} className="mt-24">
        <Anno index="C" tone="signal">
          Exploded assembly
        </Anno>
        <h2
          id={`${p.slug}-assembly`}
          className="mt-6 max-w-[20ch] text-[clamp(1.8rem,4.5vw,3rem)] text-graphite"
        >
          How a request travels through it
        </h2>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Axon flow={p.flow} />
          </div>
          <Callouts nodes={p.flow.nodes} note={p.flow.note} />
        </div>
      </section>

      {/* ---------- what it gets right ---------- */}
      {p.perks.length > 0 ? (
        <section aria-labelledby={`${p.slug}-perks`} className="mt-24">
          <Anno index="D" tone="blueprint">
            Detail notes
          </Anno>
          <h2 id={`${p.slug}-perks`} className="sr-only">
            Design details
          </h2>
          <ul className="mt-8 grid gap-px md:grid-cols-2">
            {p.perks.map((perk) => (
              <li key={perk.title} className="wash px-6 py-7">
                <h3 className="font-display text-xl text-graphite">{perk.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-lead">{perk.text}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* ---------- measured ---------- */}
      {p.bench ? (
        <section aria-labelledby={`${p.slug}-bench`} className="mt-24">
          <Anno index="E" tone="signal">
            Measured
          </Anno>
          <h2
            id={`${p.slug}-bench`}
            className="mt-6 max-w-[20ch] text-[clamp(1.8rem,4.5vw,3rem)] text-graphite"
          >
            Against the honest alternative
          </h2>
          <div className="mt-10">
            <Bench bench={p.bench} />
          </div>
        </section>
      ) : null}

      {/* ---------- parts list ---------- */}
      <section aria-labelledby={`${p.slug}-tech`} className="mt-24">
        <Anno index="F" tone="blueprint">
          Parts list
        </Anno>
        <h2 id={`${p.slug}-tech`} className="sr-only">
          Stack
        </h2>
        <dl className="mt-8 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {p.tech.map((t) => (
            <div key={t.name} className="wash px-5 py-5">
              <dt className="font-mono text-sm text-graphite">{t.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-lead">{t.role}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- the red pencil ---------- */}
      {p.limits.length > 0 ? (
        <section aria-labelledby={`${p.slug}-limits`} className="mt-24">
          <Anno index="G">Revision notes</Anno>
          <h2
            id={`${p.slug}-limits`}
            className="mt-6 max-w-[22ch] text-[clamp(1.8rem,4.5vw,3rem)] text-graphite"
          >
            What this does not do yet
          </h2>
          <ul className="mt-9 max-w-3xl space-y-5">
            {p.limits.map((l) => (
              <li key={l} className="revision-mark text-base leading-relaxed text-lead">
                {l}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* ---------- next sheet ---------- */}
      <nav aria-label="Next sheet" className="mt-24 border-t border-rule pt-10">
        <Link href={`/work/${next.slug}`} className="wash wash-hover group block px-6 py-8">
          <span className="anno text-lead">Next sheet</span>
          <span className="mt-3 flex flex-wrap items-baseline gap-4">
            <span className="font-display text-3xl text-graphite group-hover:text-signal">
              {next.name}
            </span>
            <span className="anno text-blueprint">{next.kind}</span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
