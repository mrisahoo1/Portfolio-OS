import { readingGuide } from "@/lib/readingGuide";
import Link from "next/link";
import { EditionLinks } from "@/components/EditionLinks";
import Image from "next/image";
import { studies } from "@/lib/studies";
import styles from "./research.module.css";

export const metadata = {
  title: "Independent research",
  description:
    "Explore my case studies on learning with AI, grounded robot perception and neighbourhood retail.",
  alternates: { canonical: "/research" },
};

export default function Research() {
  return (
    <main className="page">
      <p className="eyebrow">Independent case studies</p>
      <h1>Research</h1>
      <p className="muted">
        Three independent, unpublished studies. Start with a finding, explore
        the evidence, or open the full manuscript.
      </p>
      {studies.map((study) => (
        <article className={styles.story} key={study.slug}>
          <Image
            width={768}
            height={512}
            src={`/studies/${study.slug}.webp`}
            alt={study.alt}
            unoptimized
          />
          <div>
            <p className="eyebrow">{study.topic}</p>
            <h2>
              <Link href={`/research/${study.slug}`}>{study.title}</Link>
            </h2>
            <p>{readingGuide[study.slug].observation}</p>
            <Link
              href={
                "/read/" + study.slug + "#page-" + readingGuide[study.slug].page
              }
            >
              {readingGuide[study.slug].action} →
            </Link>
            <EditionLinks slug={study.slug} />
            <Link href={`/research/${study.slug}`}>
              <span>Interactive overview →</span>
            </Link>
          </div>
        </article>
      ))}
      <p className="muted">
        The covers are AI-generated illustrations. Each study distinguishes
        published evidence from my own analysis and proposed experiments.
      </p>
    </main>
  );
}
