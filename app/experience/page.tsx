import { CareerTimeline } from "@/components/Explore";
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
      <p>
        <Link href="#momentum">
          Currently at Momentum · Machine Learning Engineer ↓
        </Link>
      </p>
      <CareerTimeline />
      {[...roles].reverse().map((role) => (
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
          {role.id === "volkswagen" && <h3>Maintenance Copilot</h3>}
          <p>{role.story}</p>
          {role.id === "volkswagen" && (
            <>
              <section id="library">
                <h3>Digital Library</h3>
                <p>
                  A vehicle safety team in the US needed to check the wording
                  behind regulatory answers. I combined OCR, Azure AI Search and
                  reranking to search scanned pages and tables. A citation
                  opened the relevant page, highlighted the passage and let
                  colleagues comment on it.
                </p>
                <p>
                  Stakeholders compared the time they spent searching the old
                  repository with the new workflow and reported an 80% reduction
                  in search time.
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
          I work from India. With engineers in Germany and vehicle safety
          specialists in the US, I learned to ask what someone would do after
          reading an answer. That conversation shaped how we presented
          citations. Today I work with a South African team on what an assistant
          should be allowed to retrieve in the first place.
        </p>
        <CareerMap />
      </section>
    </main>
  );
}
