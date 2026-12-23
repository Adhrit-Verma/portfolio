import Link from "next/link";
import { Shot, Sub, Title } from "@/components/film";

export default function NotFound() {
  return (
    <Shot scene="blackout" aria-labelledby="nf-h">
      <Title as="h1" id="nf-h" now>
        No signal
      </Title>
      <Sub className="mt-5 text-lg sm:text-2xl">There is nothing at this address. One light is still on, and it is the way back.</Sub>
      <Link href="/work" className="btn btn-lit mt-6">
        Go to the work
      </Link>
    </Shot>
  );
}
