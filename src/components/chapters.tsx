import { Ground, Shot, Sub, Title } from "@/components/film";
import { credentials, endpoints, experience, identity, profileTraits, skillModules, summary } from "@/lib/resume";

const away = (proto: string) => (proto === "HTTPS" ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** Sunrise. The last shot of the home page. */
export function Contact() {
  return (
    <Shot scene="dawn" id="contact" aria-labelledby="contact-h">
      <Title id="contact-h">Still running</Title>
      <Sub className="mt-5 text-lg sm:text-2xl">
        Hiring a backend engineer? I am open to backend and GenAI roles in {identity.openTo}. Email is fastest.
      </Sub>
      <ul className="mt-6 flex flex-wrap gap-3">
        {endpoints.map((e, i) => (
          <li key={e.label}>
            <a href={e.href} className={`btn ${i === 0 ? "btn-lit" : ""}`} {...away(e.proto)}>
              {e.label === "Email" || e.label === "Phone" ? e.value : e.label}
            </a>
          </li>
        ))}
      </ul>
    </Shot>
  );
}

export function Record() {
  return (
    <>
      <Shot scene="record" short aria-labelledby="record-h">
        <Title as="h1" id="record-h" now>
          The record
        </Title>
        <Sub className="mt-5 text-lg sm:text-xl">
          {identity.name}. {identity.role}, {identity.specialism}. {identity.location}, open to {identity.openTo}.
        </Sub>
      </Shot>

      <Ground last>
        <section aria-labelledby="profile-h" className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <h2 id="profile-h" className="h-mid">
              Profile
            </h2>
            <p className="mt-6 max-w-[64ch] text-lg text-dim">{summary}</p>
          </div>
          <dl className="self-end">
            {profileTraits.map((t) => (
              <div key={t.k} className="row grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)]">
                <dt className="font-semibold">{t.k}</dt>
                <dd className="text-dim">{t.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="exp-h" className="mt-24">
          <h2 id="exp-h" className="h-mid">
            Where it has run in production
          </h2>
          {experience.map((job) => (
            <div key={job.org} className="mt-8">
              <h3 className="text-2xl font-semibold">{job.org}</h3>
              <p className="mt-1 text-dim">
                {job.role}, {job.location}. {job.period}.
              </p>
              <p className="mt-1 text-dim">{job.stack.join(", ")}</p>
              {job.missions.map((m) => (
                <div key={m.code} className="row mt-8 grid gap-x-14 gap-y-4 pt-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                  <div>
                    <h4 className="font-display text-2xl uppercase text-lit">{m.name}</h4>
                    <p className="mt-2 text-dim">{m.subtitle}</p>
                  </div>
                  <ul className="pixel-list max-w-[68ch] space-y-3 text-lg">
                    {m.log.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </section>

        <section aria-labelledby="kit-h" className="mt-24">
          <h2 id="kit-h" className="h-mid">
            What I build with
          </h2>
          <dl className="mt-8">
            {skillModules.map((m) => (
              <div key={m.id} className="row grid gap-x-14 gap-y-1 py-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <dt className="text-lg font-semibold">{m.title}</dt>
                <dd className="text-lg text-dim">{m.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="cred-h" className="mt-24">
          <h2 id="cred-h" className="h-mid">
            Education and certification
          </h2>
          <ul className="mt-8">
            {credentials.map((c) => (
              <li key={c.title} className="row grid gap-x-14 gap-y-1 py-5 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
                <span className="text-dim">{c.period}</span>
                <span>
                  <strong className="text-lg font-semibold">{c.title}</strong>
                  <span className="block text-dim">{[c.org, c.place, c.detail].filter(Boolean).join(", ")}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </Ground>
    </>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-black pb-16 pt-10 text-dim">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <p>
          {identity.name}, {identity.location}. No analytics, no trackers, no cookies.
        </p>
        <ul className="flex flex-wrap gap-x-6">
          {endpoints.map((e) => (
            <li key={e.label}>
              <a href={e.href} className="link inline-flex min-h-11 items-center" {...away(e.proto)}>
                {e.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
