import type { Metadata } from "next";
import WorkIndex from "@/components/WorkIndex";

export const metadata: Metadata = {
  title: "Work — Adhrit Verma",
  description:
    "Seven systems, what was measured, and what each does not do yet: Jimmy, Contrast, ClauseGuard, TableFox, LookOut, Gradient Dense Code and a self-extending agent system.",
};

export default function Page() {
  return <WorkIndex />;
}
