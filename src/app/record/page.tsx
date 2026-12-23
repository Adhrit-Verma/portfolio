import type { Metadata } from "next";
import { Record } from "@/components/chapters";
import { identity } from "@/lib/resume";

export const metadata: Metadata = {
  title: `Record — ${identity.name}`,
  description:
    "Profile, toolkit, employment record and credentials for Adhrit Verma — backend engineer, three years as the sole in-house developer at Newru Technologies.",
};

export default function Page() {
  return <Record />;
}
