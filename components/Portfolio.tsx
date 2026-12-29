"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/lib/projectCases";
import { chapters, episodes } from "@/data/journey";
import type { Frame } from "./world/render";
import s from "./Portfolio.module.css";
export function Board() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const root = canvas.current!.closest("section")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const panels = [...root.querySelectorAll<HTMLElement>("[data-stop]")];
    let frame = 0;
    function update() {
      frame = 0;
      const range = root.offsetHeight - root.firstElementChild!.clientHeight;
      const p =
        motion.matches || range < 20
          ? 0
          : Math.min(
              2,
              Math.max(0, (-root.getBoundingClientRect().top / range) * 2.36),
            );
      const ease = (n: number) => {
        const x = Math.max(0, Math.min(1, (n - 0.08) / 0.78));
        return x * x * (3 - 2 * x);
      };
      const a = ease(p),
        b = ease(p - 1);
      root.style.setProperty("--a", String(a));
      root.style.setProperty("--b", String(b));
      root.style.setProperty("--track", String(p));
      canvas
        .current!.parentElement!.querySelectorAll("a")
        .forEach((a) => (a.inert = p > 0.5));
      panels.forEach((panel, i) => {
        panel.inert = i !== Math.round(p);
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule);
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    let cancelled = false,
      stop: (() => void) | undefined;
    import("./world/flight")
      .then(({ fly }) => {
        if (!cancelled && canvas.current) stop = fly(canvas.current);
      })
      .catch(() => {});
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
      cancelled = true;
      stop?.();
    };
  }, []);
  return (
    <div className={s.flight}>
      <div className={s.sun} />
      <canvas aria-hidden="true" ref={canvas} />
      <Link className={s.product} href="/projects/fruitlocal">
        <Image
          src="/work/fruitlocal.webp"
          alt="FruitLocal"
          unoptimized
          width={1366}
          height={860}
          priority
        />
      </Link>
      <Link className={s.product} href="/projects/rag-battle-arena">
        <Image
          src="/work/rag.webp"
          alt="RAG Battle Arena"
          unoptimized
          width={1366}
          height={860}
        />
      </Link>
    </div>
  );
}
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
const moments = [2, 3, 4, 5, 6, 7, 8, 9];
function Scene({ index }: { index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<Frame>({
    position: index,
    light: true,
    zoom: 1,
    overview: false,
    letter: false,
    kick: 0,
    still: false,
    centered: true,
  });
  useEffect(() => {
    frame.current.position = index;
  }, [index]);
  useEffect(() => {
    const node = canvas.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false,
      loading = false,
      stop: (() => void) | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        frame.current.paused = !entry.isIntersecting;
        if (!entry.isIntersecting || loading) return;
        loading = true;
        import("./world/render")
          .then(({ start }) => {
            if (!disposed)
              stop = start(
                node,
                () => frame.current,
                () => (node.style.opacity = "0"),
                () => (node.style.opacity = "1"),
              );
          })
          .catch(() => {});
      },
      { rootMargin: "180px" },
    );
    observer.observe(node);
    return () => {
      disposed = true;
      observer.disconnect();
      stop?.();
    };
  }, []);
  return (
    <div className={s.stage}>
      <Image
        unoptimized
        width={900}
        height={900}
        src={"/images/scene-" + index + ".webp"}
        alt=""
      />
      <canvas aria-hidden="true" ref={canvas} />
    </div>
  );
}
export function Timeline() {
  const [step, show] = useState(4);
  const index = moments[step],
    ch = chapters[index];
  return (
    <section className={s.timeline}>
      <Scene index={index} />
      <div>
        <div className={s.steps}>
          <button
            aria-label="Earlier milestone"
            onClick={() => show((step + 7) % 8)}
          >
            <ArrowLeft />
          </button>
          <span>{step + 1} / 8</span>
          <button
            aria-label="Later milestone"
            onClick={() => show((step + 1) % 8)}
          >
            <ArrowRight />
          </button>
        </div>
        <div aria-live="polite">
          <span className={s.label}>
            {ch.period} · {ch.place}
          </span>
          <h2>{ch.title}</h2>
          <p>{ch.story}</p>
        </div>
        <div className={s.links}>
          <Link href={"/journey#" + ch.id}>
            Full journey <ArrowUpRight />
          </Link>
          <a href={index === 6 ? episodes[0].url : ch.href}>
            {index === 6 ? "Watch AI Shots" : "Full story"} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
