"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { TryProject } from "./Explore";
import { projects } from "@/lib/projectCases";

import s from "./Portfolio.module.css";
const screens = [
  [
    "fruitlocal",
    "fruitlocal",
    "Platforms",
    "I connected nearby sellers to buyers and built the stock reservation logic that keeps two orders from claiming the same fruit.",
  ],
  [
    "rag-battle-arena",
    "rag",
    "AI & search",
    "I built a side-by-side comparison of four retrieval methods so I could see which passages a change in wording pushed out of view.",
  ],
  [
    "rupeelens",
    "rupeelens",
    "Platforms",
    "I built a dashboard that reconciles bank, card and UPI records so moving money between accounts doesn’t inflate spending.",
  ],
  [
    "job-search-engine",
    "job",
    "AI & search",
    "I combined European job feeds, removed duplicate listings and ranked roles against a résumé before drafting outreach.",
  ],
];
export function Gallery({ standalone = false }) {
  const [filter, set] = useState("All");
  useEffect(() => {
    function sync() {
      const q = new URLSearchParams(location.search).get("work");
      set(q === "Platforms" || q === "AI & search" ? q : "All");
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function choose(f: string) {
    const url = new URL(location.href);
    if (f === "All") url.searchParams.delete("work");
    else url.searchParams.set("work", f);
    history.pushState(null, "", url);
    set(f);
  }
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="work" className={s.work}>
      <span className={s.label}>Independent projects</span>
      <div className={s.bar}>
        <Title>
          My work<span>.</span>
        </Title>
        <div className={s.filters}>
          {["All", "AI & search", "Platforms"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => choose(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className={s.grid} aria-live="polite">
        {screens
          .filter((row) => filter === "All" || filter === row[2])
          .map(([slug, img, , line]) => {
            const project = projects.find((p) => p.slug === slug)!;
            return (
              <article
                key={slug}
                className={slug === "fruitlocal" ? s.feature : undefined}
              >
                <Link
                  href={"/projects/" + slug}
                  onPointerMove={(e) => {
                    const node = e.currentTarget,
                      r = node.getBoundingClientRect();
                    node.style.setProperty(
                      "--x",
                      ((e.clientX - r.left) / r.width - 0.5) * 15 + "deg",
                    );
                    node.style.setProperty(
                      "--y",
                      ((e.clientY - r.top) / r.height - 0.5) * -13 + "deg",
                    );
                  }}
                >
                  <div className={s.preview}>
                    <Image
                      unoptimized
                      width={1366}
                      height={860}
                      src={"/work/" + img + ".webp"}
                      alt={project.title + " interface"}
                    />
                  </div>
                  <h3>
                    {project.title}
                    <ArrowUpRight />
                  </h3>
                </Link>
                <TryProject slug={slug} title={project.title} />
                <p>{line}</p>
                {slug === "fruitlocal" && (
                  <>
                    <p>
                      Marketplace prototype · Simulated payments · No merchant
                      pilot verified
                    </p>
                    <Link href="/projects/fruitlocal">
                      Engineering case study ↗
                    </Link>
                  </>
                )}
                {project.live && <a href={project.live}>Open live app ↗</a>}
              </article>
            );
          })}
      </div>
      <section className={s.lab} aria-label="Volkswagen projects">
        <span className={s.label}>Volkswagen · Production work</span>
        <div id="maintenance-copilot">
          <h3>Maintenance Copilot</h3>
          <p>
            I worked with Audi’s Neckarsulm team to connect SAP maintenance
            histories and technical manuals in Azure. An engineer could check
            the records behind an answer before deciding whether a past incident
            applied to a new one.
          </p>
          <Link href="/experience#volkswagen">My role at Volkswagen ↗</Link>
        </div>
        <div id="digital-library">
          <h3>Digital Library</h3>
          <p>
            For American clients, I combined OCR, Azure AI Search, hybrid
            retrieval and reranking to search regulatory documents. I traced
            errors back through the pipeline to check whether a table had been
            misread or the wrong page had been retrieved.
          </p>
          <Link href="/experience#library">
            How I traced answers to sources ↗
          </Link>
        </div>
      </section>
      <aside className={s.lab}>
        <span className={s.label}>From the lab · Prototype</span>
        <h3>DealSignal Radar</h3>
        <p>
          Which companies deserve a closer look? I built an offline research
          tool that ranks fictional companies using weighted signals. The score
          sets a reading order. It doesn’t predict a deal.
        </p>
        <div className={s.flow}>
          Evidence <ArrowRight /> Scoring <ArrowRight /> Review
        </div>
        <a href="https://github.com/mrisahoo1/dealsignal-radar">
          Explore the source ↗
        </a>
      </aside>
    </section>
  );
}
