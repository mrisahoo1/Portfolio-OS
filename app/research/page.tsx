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
            <p>{study.question}</p>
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
