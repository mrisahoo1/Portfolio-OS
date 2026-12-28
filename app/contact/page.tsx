import { ContactLinks } from "@/components/CareerReview";

export const metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <main className="page">
      <p className="eyebrow">Mrityunjay Sahoo · India</p>
      <h1>Get in touch</h1>
      <p>
        I’m interested in research collaborations and engineering opportunities
        in intelligent agents, information retrieval and data systems. What are
        you working on?
      </p>
      <ContactLinks />
    </main>
  );
}
