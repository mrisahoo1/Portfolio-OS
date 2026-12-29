import { roles } from "@/lib/career";
import Image from "next/image";
import Link from "next/link";
import { chapters } from "@/data/journey";
import { CareerMap } from "@/components/CareerMap";
import { LeadershipHub } from "@/components/LeadershipHub";
import css from "@/components/Career.module.css";

export const metadata = {
  title: "Experience",
  description:
    "From industrial RAG for Audi’s German teams and regulatory search for American clients to AI agents and data engineering at Momentum Services.",
  alternates: { canonical: "/experience" },
};

export default function Experience() {
  return (
    <main className={"page " + css.review}>
      <p className="eyebrow">Professional journey · India</p>
      <h1>Experience</h1>
      <nav className={css.links} aria-label="Employers">
        {roles.map((role) => (
          <a key={role.id} href={"#" + role.id}>
            {role.company.split(" ")[0]}
          </a>
        ))}
      </nav>
      {roles.map((role) => (
        <article className={css.role} key={role.id} id={role.id}>
          <p className="eyebrow">
            {role.dates} · {role.place}
          </p>
          <h2>{role.company}</h2>
          <h3>{role.title}</h3>
          <Link href={"/journey#" + role.id} className="workScene">
            <Image
              unoptimized
              width={540}
              height={540}
              src={
                "/images/scene-" +
                chapters.findIndex((ch) => ch.id === role.id) +
                ".webp"
              }
              alt=""
            />
            View in 3D ↗
          </Link>
          <p>{role.story}</p>
          {role.id === "volkswagen" && (
            <>
              <section id="library">
                <h3>Digital Library</h3>
                <p>
                  I worked with American clients on a production multimodal RAG
                  application for regulatory documents. Scanned pages, tables
                  and surrounding text have to stay connected. I combined OCR,
                  Azure AI Search, hybrid retrieval and reranking to link
                  generated answers back to the exact source pages.
                </p>
                <p>
                  Tracing an answer back to a page let me investigate whether an
                  error began in extraction, retrieval, ranking or generation.
                  That’s what drew me to retrieval evaluation.
                </p>
              </section>
              <div id="leadership">
                <h3>Innovation and leadership at Volkswagen</h3>
                <LeadershipHub />
              </div>
            </>
          )}
        </article>
      ))}
      <section id="international">
        <h2>Working across borders</h2>
        <p>
          I worked from India. I’m outgoing, and I enjoy talking with people who
          see a problem from a different angle. Adapting to new teams across
          countries made me curious about what I could learn by studying abroad.
        </p>
        <CareerMap />
      </section>
    </main>
  );
}
