import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { Leadership } from "@/components/Leadership";
import { HumanLayer } from "@/components/HumanLayer";
export const metadata: Metadata = { title: "About | Mrityunjay Sahoo", alternates: { canonical: "/about" } };
export default function AboutPage() { return <><PageHeading title="About me" description="I’m an AI engineer who enjoys building useful software, sharing what I learn, and bringing people together through technology." /><Leadership /><HumanLayer /></>; }
