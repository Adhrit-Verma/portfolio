import Link from "next/link";
import { Anno } from "@/components/sheet";
import { featured, projects, recovered } from "@/lib/projects";
import type { Project } from "@/lib/projects";

/** A drawing set opens with its index: sheet number, title, revision, status. */
function SheetRow({ p, no }: { p: Project; no: number }) {
  return (
    <li>
      <Link
        href={`/work/${p.slug}`}
        className="wash wash-hover group grid gap-x-6 gap-y-3 px-5 py-6 sm:px-7 md:grid-cols-[4rem_minmax(0,22ch)_minmax(0,1fr)_auto] md:items-baseline"
      >
        <span className="anno fig text-lead group-hover:text-signal">
          {String(no).padStart(2, "0")}
        </span>
        <span className="font-display text-2xl text-graphite">{p.name}</span>
        <span className="min-w-0">
          <span className="anno block text-lead">{p.kind}</span>
          <span className="mt-2.5 block max-w-2xl text-base leading-relaxed text-lead">
            {p.hook}
          </span>
        </span>
        <span className="anno whitespace-nowrap text-blueprint">{p.status}</span>
      </Link>
    </li>
  );
}

export default function WorkIndex() {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:py-20">
      <Anno index="01" tone="signal">
        Sheet index
      </Anno>
      <h1 className="mt-7 max-w-[18ch] text-[clamp(2.4rem,7vw,5rem)] text-graphite">
        Every system, on one sheet each
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-lead">
        {projects.length} drawings. Each one carries what it does, the assembly it runs through, the
        figures that were measured, and — in red — what is still unproven.
      </p>

      <h2 className="anno mt-16 text-graphite">Current · {featured.length} sheets</h2>
      <ul className="mt-6 space-y-px">
        {featured.map((p, i) => (
          <SheetRow key={p.slug} p={p} no={i + 1} />
        ))}
      </ul>

      <h2 className="anno mt-16 text-graphite">Archive · {recovered.length} sheets</h2>
      <ul className="mt-6 space-y-px">
        {recovered.map((p, i) => (
          <SheetRow key={p.slug} p={p} no={featured.length + i + 1} />
        ))}
      </ul>
    </div>
  );
}
