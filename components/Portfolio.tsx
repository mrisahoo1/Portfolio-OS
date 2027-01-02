"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RepairExample, LibraryExample } from "./ProductionExamples";
import { TryProject } from "./Explore";
import { projects } from "@/lib/projectCases";

import s from "./Portfolio.module.css";
const screens = [
  [
    "rag-battle-arena",
    "rag",
    "AI & search",
    "I built a lab that runs one question through four retrieval pipelines. You can follow a passage as its rank changes and export the evidence as JSON.",
  ],
  [
    "rupeelens",
    "rupeelens",
    "Platforms",
    "Planning a move from India to Europe made me wonder how to keep two budgets separate. RupeeLens reconciles transactions, compares transfer costs and keeps each country’s ledger independent.",
  ],
  [
    "job-search-engine",
    "job",
    "AI & search",
    "I built Trailhead to rank jobs against a résumé and show which skills match, where the gaps are and why a role might be worth pursuing.",
  ],
  [
    "fruitlocal",
    "fruitlocal",
    "Platforms",
    "I connected nearby sellers to buyers and built the stock reservation logic that keeps two orders from claiming the same fruit.",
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
          Projects<span>.</span>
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
                className={slug === "rag-battle-arena" ? s.feature : undefined}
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
        <div className={s.production} id="maintenance-copilot">
          <div>
            <h3>Maintenance Copilot</h3>
            <p>
              When a machine stopped at Audi’s Neckarsulm plant, engineers
              needed both the manual and a record of previous repairs. I built
              an Azure assistant that searched technical manuals and SAP
              maintenance histories together. Engineers could open the source
              behind each answer.
            </p>
            <Link href="/experience#volkswagen">My role at Volkswagen ↗</Link>
          </div>
          <RepairExample />
        </div>
        <div className={s.production} id="digital-library">
          <div>
            <h3>Digital Library</h3>
            <p>
              A search result is hard to verify when the answer sits in one cell
              of a scanned table. For US clients, I built a library that
              extracted text from regulatory documents, searched by keyword and
              meaning, and linked each answer to the original page.
            </p>
            <Link href="/experience#library">
              How I traced answers to sources ↗
            </Link>
          </div>
          <LibraryExample />
        </div>
      </section>
      <section
        className={s.lab}
        id="bbps-alumni-portal"
        aria-labelledby="portal-title"
      >
        <span className={s.label}>Community project · Navi Mumbai</span>
        <div className={s.production}>
          <div>
            <h3 id="portal-title">BBPS Alumni Portal</h3>
            <p>
              I studied at Bal Bharati Public School, Navi Mumbai, from nursery
              through Class XII. When I was elected Vice President of its first
              Alumni Association, I wanted to give graduates a way to stay in
              touch between reunions.
            </p>
            <p>
              I built the portal independently. Alumni can look up classmates,
              find a mentor, share a job opening or organise a meetup. I used
              Next.js, Drizzle and PostgreSQL to control which profile details
              members can see.
            </p>
            <p className={s.launch}>Launch planned on the school’s domain.</p>
            <div className={s.flow}>
              <a href="https://github.com/mrisahoo1/alumni-portal">
                View code ↗
              </a>
              <a href="/about#alumni">My role in the association ↗</a>
            </div>
          </div>
          <a
            className={s.portal}
            href="/images/alumni.jpg"
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src="/images/alumni.jpg"
              width={1440}
              height={960}
              alt="BBPS Navi Mumbai portal homepage with the alumni feed, directory and noticeboard"
              unoptimized
            />
            <span>
              Enlarge portal preview <ArrowUpRight size={17} />
            </span>
          </a>
        </div>
      </section>
    </section>
  );
}
