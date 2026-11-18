import { Anno } from "@/components/sheet";
import { experience } from "@/lib/resume";

/**
 * The employment record, drawn as a revision history: each mission is a block
 * of dated work with its own code, the way a drawing logs what changed and when.
 */
export default function CaseLog() {
  return (
    <section id="caselog" aria-labelledby="caselog-h" className="mt-24 scroll-mt-20">
      <Anno index="03" tone="signal">
        Experience
      </Anno>
      <h2 id="caselog-h" className="mt-6 text-[clamp(1.8rem,4.5vw,3rem)] text-graphite">
        Where it has run in production
      </h2>

      {experience.map((job) => (
        <div key={job.org} className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-b border-rule pb-5">
            <div>
              <h3 className="font-display text-2xl text-graphite">{job.org}</h3>
              <p className="anno mt-2.5">
                {job.role} · {job.location}
              </p>
            </div>
            <p className="anno fig text-blueprint">{job.period}</p>
          </div>

          <ul className="anno mt-5 flex flex-wrap gap-2">
            {job.stack.map((s) => (
              <li key={s} className="border border-rule px-2.5 py-1.5 normal-case text-lead">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-px">
            {job.missions.map((m) => (
              <div key={m.code} className="wash px-6 py-7">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="anno-sm fig text-lead">{m.code}</span>
                  <h4 className="font-display text-xl text-graphite">{m.name}</h4>
                  <span className="anno text-blueprint">{m.subtitle}</span>
                </div>
                <ul className="mt-5 space-y-3">
                  {m.log.map((line) => (
                    <li
                      key={line}
                      className="flex gap-3 text-base leading-relaxed text-lead"
                    >
                      <span aria-hidden="true" className="mt-2.5 h-px w-4 flex-none bg-rule-hi" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
