import Link from "next/link";
import { Contact } from "@/components/chapters";
import { Ground, Shot, Steps, Sub, Title } from "@/components/film";
import { featured, recovered } from "@/lib/projects";
import type { SceneId } from "@/lib/city";
import { identity, proof, stats, thesis } from "@/lib/resume";

/** The delivery loop he owns, end to end. */
const DELIVERY = {
  nodes: [
    { label: "Design", sub: "Requirements straight from the operator" },
    { label: "API", sub: "FastAPI, Node, REST, validated with Pydantic" },
    { label: "Schema", sub: "PostgreSQL, indexes, RBAC", hot: true },
    { label: "CI/CD", sub: "GitLab pipelines with tests as the gate" },
    { label: "Deploy", sub: "Linux VPS, owned end to end", hot: true },
  ],
  note: "The same person writes the migration and takes the call when it breaks.",
};

/** One night in the city: dusk, five districts, dawn. */
export default function Home() {
  return (
    <>
      <Shot scene="dusk" aria-labelledby="home-h">
        <Title as="h1" id="home-h" now line max="13rem">
          {identity.name}
        </Title>
        <Sub className="mt-5 text-lg sm:text-2xl">
          {identity.role}, {identity.specialism}. I build what keeps running after everyone logs off.
        </Sub>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${identity.email}`} className="btn btn-lit">
            Email me
          </a>
          <Link href="/work" className="btn">
            See the work
          </Link>
          <Link href="/record" className="btn">
            Read the record
          </Link>
        </div>
      </Shot>

      <Ground aria-labelledby="thesis-h">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <h2 id="thesis-h" className="h-big">
              Everything here runs when nobody is watching.
            </h2>
            <p className="mt-7 max-w-[60ch] text-lg text-dim">{thesis}</p>
          </div>
          <dl className="self-end">
            {[
              { k: "Experience", v: `3 years, the only in-house developer at ${identity.employer}` },
              { k: "Open to", v: identity.openTo },
              ...proof,
            ].map((r) => (
              <div key={r.k} className="row grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="font-semibold">{r.k}</dt>
                <dd className="text-dim">{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="order-2 mt-3 font-semibold">{s.label}</dt>
              <dd className="figure order-1">{`${s.prefix}${s.value}${s.suffix}`}</dd>
              <dd className="order-3 mt-1 text-sm text-dim">{s.note}</dd>
            </div>
          ))}
        </dl>

        <h2 className="h-mid mt-24">One person, the whole route</h2>
        <div className="mt-10">
          <Steps flow={DELIVERY} />
        </div>
      </Ground>

      {featured.map((p) => (
        <Shot key={p.slug} scene={p.slug as SceneId} aria-labelledby={`${p.slug}-h`}>
          <Title id={`${p.slug}-h`}>{p.name}</Title>
          <div className="mt-5 grid items-end gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <Sub className="text-lg sm:text-xl">{p.hook}</Sub>
            <div className="flex flex-wrap items-end gap-x-8 gap-y-4 lg:justify-end">
              <dl className="plate flex gap-8 px-4 py-3">
                {p.metrics.slice(0, 2).map((m) => (
                  <div key={m.k} className="flex flex-col-reverse">
                    <dt className="text-sm text-dim">{m.k}</dt>
                    <dd className="font-display text-2xl sm:text-3xl">{m.v}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/work/${p.slug}`} className="btn btn-lit">
                Open {p.name}
              </Link>
            </div>
          </div>
        </Shot>
      ))}

      <Ground aria-labelledby="more-h">
        <h2 id="more-h" className="h-mid">
          Further out of town
        </h2>
        <ul className="mt-8">
          {recovered.map((p) => (
            <li key={p.slug} className="row">
              <Link href={`/work/${p.slug}`} className="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <span className="font-display text-2xl uppercase group-hover:text-lit">{p.name}</span>
                <span className="text-lg text-dim">{p.hook}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/work" className="btn mt-8">
          All seven systems
        </Link>
      </Ground>

      <Contact />
    </>
  );
}
