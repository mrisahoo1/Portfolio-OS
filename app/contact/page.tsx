import type { Metadata } from "next";
import { AskPortfolio } from "@/components/AskPortfolio";
import { Contact } from "@/components/Contact";
export const metadata: Metadata = { title: "Contact | Mrityunjay Sahoo", alternates: { canonical: "/contact" } };
export default function ContactPage() { return <><Contact /><AskPortfolio /></>; }

