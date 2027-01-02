import Link from "next/link";
import Image from "next/image";
import { ContactLinks } from "@/components/CareerReview";

export const metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <main className="page">
      <p className="eyebrow">Mrityunjay Sahoo · India</p>
      <Image
        className="goodbye"
        unoptimized
        width={490}
        height={490}
        src="/work/rider.webp"
        alt=""
      />{" "}
      <h1>Get in touch</h1>
      <p>
        I’m interested in research collaborations and engineering opportunities
        in intelligent agents, information retrieval and data systems. What are
        you working on?
      </p>
      <ContactLinks />
      <div className="actions">
        <Link href="/cv">View CV →</Link>
        <Link href="/research">Read my research →</Link>
      </div>
    </main>
  );
}
