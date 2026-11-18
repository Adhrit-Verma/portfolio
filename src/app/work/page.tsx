import type { Metadata } from "next";
import WorkIndex from "@/components/WorkIndex";

export const metadata: Metadata = {
  title: "Systems — Adhrit Verma",
  description:
    "Every system on one sheet each: Jimmy, Contrast, ClauseGuard, TableFox, LookOut, Gradient Dense Code and a self-extending agent system.",
};

export default function Page() {
  return <WorkIndex />;
}
