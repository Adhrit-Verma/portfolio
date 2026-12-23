import Image from "next/image";
import Link from "next/link";
import { Ground, Shot, Sub, Title } from "@/components/film";
import { projects } from "@/lib/projects";

/** The contact sheet: one frame of the city per system (scripts/stills.mjs). */
export default function WorkIndex() {
  return (
    <>
      <Shot scene="atlas" short aria-labelledby="work-h">
        <Title as="h1" id="work-h" now>
          The work
        </Title>
        <Sub className="mt-5 text-lg sm:text-xl">
          Seven systems, each with its own district. Every page says what it does, what was measured, and what it does not do yet.
        </Sub>
      </Shot>
      <Ground last>
        <h2 className="sr-only">All systems</h2>
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
              <Link href={`/work/${p.slug}`} className="frame group block">
                <span className={`block overflow-hidden ${i === 0 ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[16/9]"}`}>
                  <Image src={`/city/${p.slug}.webp`} width={1280} height={720} alt="" loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
                </span>
                <span className="mt-5 block font-display text-2xl uppercase leading-none group-hover:text-lit sm:text-3xl">{p.name}</span>
                <span className="mt-3 block max-w-[60ch] text-lg text-dim">{p.hook}</span>
                <span className="mt-2 block">
                  {p.metrics[0].k}: <strong>{p.metrics[0].v}</strong>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Ground>
    </>
  );
}
