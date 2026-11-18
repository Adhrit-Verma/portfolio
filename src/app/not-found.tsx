import Link from "next/link";
import { Anno } from "@/components/sheet";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70svh] w-full max-w-[1600px] flex-col items-start justify-center px-5 py-24 sm:px-8">
      <Anno index="404" tone="signal">
        Sheet not in set
      </Anno>
      <h1 className="mt-7 max-w-[14ch] text-[clamp(2.4rem,8vw,5.5rem)] text-graphite">
        No drawing at this address
      </h1>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-lead">
        The link is dead, or the sheet was never issued. Everything that exists is in the index.
      </p>
      <Link href="/work" className="pill pill-primary mt-10">
        Open the sheet index →
      </Link>
    </section>
  );
}
