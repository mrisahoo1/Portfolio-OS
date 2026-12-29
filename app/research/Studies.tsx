"use client";
import { useState } from "react";
import { readingGuide } from "@/lib/readingGuide";
import Link from "next/link";
import { EditionLinks } from "@/components/EditionLinks";
import Image from "next/image";
import { studies } from "@/lib/studies";
import styles from "./research.module.css";

export default function Studies() {
  const [view, set] = useState("Findings");
  return (
    <main className="page">
      <p className="eyebrow">Independent case studies</p>
      <h1>Research</h1>
      <p className="muted">
        Three independent, unpublished studies. Start with a finding, explore
        the evidence, or open the full manuscript.
      </p>
      <div
        className={styles.switcher}
        role="group"
        aria-label="Compare studies by"
      >
        {["Findings", "Methods", "Limitations"].map((tab) => (
          <button
            key={tab}
            aria-pressed={view === tab}
            onClick={() => set(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      {studies.map((study) => (
        <article className={styles.story} key={study.slug}>
          <Link
            href={
              view === "Findings"
                ? "/research/" + study.slug
                : "/read/" +
                  study.slug +
                  "#page-" +
                  readingGuide[study.slug].page
            }
            className={styles.cover}
            key={view}
          >
            <Image
              unoptimized
              width={768}
              height={512}
              src={
                view === "Findings"
                  ? "/studies/" + study.slug + ".webp"
                  : "/studies/figures/" +
                    readingGuide[study.slug].figure +
                    ".png"
              }
              alt={
                view === "Findings"
                  ? study.alt
                  : readingGuide[study.slug].action
              }
            />
          </Link>
          <div>
            <p className="eyebrow">{study.topic}</p>
            <h2>
              <Link href={`/research/${study.slug}`}>{study.title}</Link>
            </h2>
            <p key={view} className={styles.finding}>
              {view === "Findings"
                ? readingGuide[study.slug].observation
                : view === "Methods"
                  ? study.method
                  : readingGuide[study.slug].boundary}
            </p>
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
