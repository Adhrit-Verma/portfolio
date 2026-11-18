import type { Metadata } from "next";
import CaseLog from "@/components/CaseLog";
import { AccessPanel, Credentials, Profile } from "@/components/chapters";
import { identity } from "@/lib/resume";

export const metadata: Metadata = {
  title: `Record — ${identity.name}`,
  description:
    "Profile, toolkit, employment record and credentials for Adhrit Verma — backend engineer, three years as the sole in-house developer at Newru Technologies.",
};

/** Sheet 02: the dense, scannable one. A recruiter should finish it in a minute. */
export default function Page() {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-14 sm:px-8 lg:py-20">
      <h1 className="sr-only">Record — {identity.name}</h1>
      <Profile />
      <AccessPanel />
      <CaseLog />
      <Credentials />
    </div>
  );
}
