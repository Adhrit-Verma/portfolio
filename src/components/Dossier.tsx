import Image from "next/image";
import Link from "next/link";
import { Ground, Shot, Steps, Sub, Title } from "@/components/film";
import type { SceneId } from "@/lib/city";
import { projects } from "@/lib/projects";
import type { Project } from "@/lib/projects";

/** Measured against the alternative: each bar is a row of windows, lit or dark. */
function Bench({ bench }: { bench: NonNullable<Project["bench"]> }) {
  return (
    <>
      <div className="mt-8">
        {bench.rows.map((r) => {
          const max = Math.max(r.a, r.b) || 1;
          return (
            <div key={r.k} className="row grid gap-x-14 gap-y-4 py-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <h3 className="text-lg font-semibold">{r.k}</h3>
              <dl className="space-y-3">
                {([[bench.legend.a, r.a, true], [bench.legend.b, r.b, false]] as const).map(([k, v, ours]) => (
                  <div key={k} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1 sm:grid-cols-[9rem_minmax(0,1fr)_6rem]">
                    <dt className={ours ? "" : "text-dim"}>{k}</dt>
                    <dd aria-hidden="true" className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto">
                      <span className={`windows ${ours ? "windows-lit" : ""}`} style={{ width: `${(v / max) * 100}%` }} />
                    </dd>
                    <dd className={`text-right font-display text-xl ${ours ? "text-lit" : "text-dim"}`}>
                      {v.toLocaleString("en-US")}
                      {r.unit === "%" ? "%" : r.unit ? ` ${r.unit}` : ""}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
      <p className="mt-5 max-w-[68ch] text-dim">{bench.caption}</p>
    </>
  );
}

export default function Dossier({ p }: { p: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const repo = p.url.includes("github.com");
  const status = p.status.charAt(0) + p.status.slice(1).toLowerCase();

  return (
    <article>
      <Shot scene={p.slug as SceneId} aria-labelledby="p-h">
        <Title as="h1" id="p-h" now max="11rem">
          {p.name}
        </Title>
        <Sub className="mt-5 text-lg sm:text-2xl">{p.hook}</Sub>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-lit">
            {repo ? "Read the code" : "Visit the site"}
          </a>
          <Link href="/work" className="btn">
            All systems
          </Link>
        </div>
      </Shot>

      <Ground>
        <p className="text-lg text-dim">
          {p.kind}. {status}, {p.year}.
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {p.metrics.map((m) => (
            <div key={m.k} className="flex flex-col-reverse justify-end">
              <dt className="mt-3 text-dim">{m.k}</dt>
              <dd className="figure">{m.v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-24 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <section aria-labelledby="problem-h">
            <h2 id="problem-h" className="h-mid">
              The problem
            </h2>
            <p className="mt-6 max-w-[62ch] text-lg text-dim">{p.problem}</p>
          </section>
          <section aria-labelledby="approach-h">
            <h2 id="approach-h" className="h-mid">
              What I built
            </h2>
            <p className="mt-6 max-w-[62ch] text-lg text-dim">{p.approach}</p>
          </section>
        </div>

        {p.film || p.shots.length > 0 ? (
          <section aria-labelledby="shots-h" className="mt-24">
            <h2 id="shots-h" className="h-mid">
              On screen
            </h2>
            <div className="mt-8 grid gap-x-6 gap-y-10 lg:grid-cols-2">
              {p.film ? (
                <figure className="lg:col-span-2">
                  <video controls preload="none" playsInline poster={p.film.poster} className="aspect-video w-full bg-black">
                    <source src={p.film.src} type="video/mp4" />
                  </video>
                  <figcaption className="mt-3 text-dim">
                    {p.film.caption} ({p.film.duration})
                  </figcaption>
                </figure>
              ) : null}
              {p.shots.map((s, i) => {
                // an odd one out takes the full row: enlarged if it can be, beside its caption if not
                const alone = p.shots.length % 2 === 1 && i === (p.film ? p.shots.length - 1 : 0);
                const small = s.w < 1000;
                return (
                  <figure key={s.src} className={alone ? `lg:col-span-2 ${small ? "items-end gap-6 lg:grid lg:grid-cols-2" : ""}` : ""}>
                    <Image src={s.src} width={s.w} height={s.h} alt={s.alt} className="h-auto w-full" />
                    <figcaption className="mt-3 text-dim">{s.caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        ) : null}

        <section aria-labelledby="flow-h" className="mt-24">
          <h2 id="flow-h" className="h-mid">
            How a request travels through it
          </h2>
          <div className="mt-10">
            <Steps flow={p.flow} />
          </div>
        </section>

        {p.bench ? (
          <section aria-labelledby="bench-h" className="mt-24">
            <h2 id="bench-h" className="h-mid">
              Measured, not claimed
            </h2>
            <Bench bench={p.bench} />
          </section>
        ) : null}

        {p.perks.length > 0 ? (
          <section aria-labelledby="perks-h" className="mt-24">
            <h2 id="perks-h" className="h-mid">
              The decisions that matter
            </h2>
            <ul className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {p.perks.map((k) => (
                <li key={k.title}>
                  <h3 className="text-xl font-semibold">{k.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-dim">{k.text}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-24 grid gap-x-20 gap-y-24 lg:grid-cols-2">
          <section aria-labelledby="tech-h">
            <h2 id="tech-h" className="h-mid">
              Built with
            </h2>
            <dl className="mt-8">
              {p.tech.map((t) => (
                <div key={t.name} className="row grid gap-x-6 py-3.5 sm:grid-cols-2">
                  <dt className="font-semibold">{t.name}</dt>
                  <dd className="text-dim">{t.role}</dd>
                </div>
              ))}
            </dl>
          </section>
          {p.limits.length > 0 ? (
            <section aria-labelledby="limits-h">
              <h2 id="limits-h" className="h-mid">
                What it does not do yet
              </h2>
              <ul className="pixel-list mt-8 space-y-5 text-lg">
                {p.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </Ground>

      <Shot scene={next.slug as SceneId} short aria-label="Next system">
        <Title as="p">{next.name}</Title>
        <Sub className="mt-5 text-lg sm:text-xl">{next.kind}</Sub>
        <Link href={`/work/${next.slug}`} className="btn btn-lit mt-6">
          Next: {next.name}
        </Link>
      </Shot>
    </article>
  );
}
