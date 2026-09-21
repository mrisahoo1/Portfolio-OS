import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { WorkTimeline } from "@/components/WorkTimeline";
import { TechStack } from "@/components/TechStack";
export const metadata: Metadata = { title: "Experience & Skills | Mrityunjay Sahoo", alternates: { canonical: "/experience" } };
export default function ExperiencePage() { return <><PageHeading title="Experience & skills" description="My roles, the systems I’ve worked on, and the tools I use to build them." /><WorkTimeline /><TechStack /></>; }
