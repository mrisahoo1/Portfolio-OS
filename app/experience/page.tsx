import { roles } from "@/lib/career";
import { CareerDemo } from "@/components/CareerDemo";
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
          <p>{role.intro}</p>
          <details>
            <summary>What I worked on</summary>
            <p>{role.story}</p>
          </details>
          <details>
            <summary>Explore {role.demo}</summary>
            <p>{role.detail}</p>
            <CareerDemo id={role.id} />
          </details>
          {role.id === "volkswagen" && (
            <>
              <details id="library">
                <summary>Explore Digital Library</summary>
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
                <CareerDemo id="library" />
              </details>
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
