"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight, Play, X } from "lucide-react";
import { roles } from "@/lib/career";
import { chapters } from "@/data/journey";
import s from "./Explore.module.css";
const Lab = dynamic(() => import("./ProjectsLab"), {
  loading: () => <p role="status">Opening demo…</p>,
});

const highlights: Record<string, [string, string]> = {
  mettl: ["Mercer Mettl", "Measuring coding skills"],
  volkswagen: ["Volkswagen", "Searching repair records"],
  latent: ["Latent Bridge", "Tracing contract clauses"],
  snapwork: ["SnapWork", "Planning a budget"],
  momentum: ["Momentum", "Keeping sessions separate"],
};
export function CareerTimeline() {
  const order = [...roles].reverse();
  const [id, set] = useState("mettl");
  const role = order.find((r) => r.id === id)!;
  return (
    <div className={s.timeline}>
      <nav aria-label="Career timeline" className={s.stops}>
        {order.map((r) => (
          <button
            key={r.id}
            aria-pressed={id === r.id}
            onClick={(event) => {
              set(r.id);
              event.currentTarget.scrollIntoView({
                inline: "nearest",
                block: "nearest",
              });
            }}
          >
            <small>{r.dates.match(/\d{4}/)?.[0]}</small>
            {highlights[r.id][0]}
          </button>
        ))}
      </nav>
      <div className={s.spotlight} aria-live="polite">
        <div key={id}>
          <Image
            unoptimized
            src={
              "/images/scene-" +
              chapters.findIndex((c) => c.id === id) +
              ".webp"
            }
            alt=""
            width={480}
            height={480}
          />
          <div>
            <small>
              {role.title} · {role.place}
            </small>
            <h2>{highlights[id][1]}</h2>
            <p>{role.intro}</p>
            <a href={"#" + id}>Read about {highlights[id][0]} ↓</a>
          </div>
        </div>
      </div>
    </div>
  );
}
const sections = [
  ["education", "Education"],
  ["experience", "Experience"],
  ["expertise", "Skills"],
  ["work", "Projects"],
  ["studies", "Studies"],
  ["leadership", "Awards"],
];
export function CvIndex() {
  const [at, set] = useState(0);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const stops = sections.map(([id]) => document.getElementById(id)!);
    function follow() {
      const offset =
        parseFloat(
          getComputedStyle(document.documentElement).scrollPaddingTop,
        ) +
        parseFloat(getComputedStyle(stops[0]).scrollMarginTop) +
        3;
      const visible = stops.findLastIndex(
        (el) => el.getBoundingClientRect().top <= offset,
      );
      const bottom =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      const target = stops.findIndex(
        (el) =>
          location.hash === "#" + el.id &&
          el.getBoundingClientRect().top >= offset - 6,
      );
      set(
        bottom
          ? target >= 0
            ? target
            : stops.length - 1
          : Math.max(0, visible),
      );
    }
    follow();
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    window.addEventListener("hashchange", follow);
    return () => {
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
      window.removeEventListener("hashchange", follow);
    };
  }, []);
  useEffect(() => {
    const n = nav.current!,
      a = n.children[at] as HTMLElement;
    n.scrollLeft = a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2;
  }, [at]);
  return (
    <nav ref={nav} aria-label="CV sections" className={s.index}>
      {sections.map(([id, name], i) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={at === i ? "location" : undefined}
        >
          {name}
        </a>
      ))}
    </nav>
  );
}

export function TryProject({ slug, title }: { slug: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, set] = useState(false);
  return (
    <>
      <button
        className={s.try}
        onClick={() => {
          set(true);
          dialog.current?.showModal();
        }}
        aria-label={"Try demo for " + title}
      >
        <Play size={14} fill="currentColor" /> Try demo
      </button>
      <dialog
        ref={dialog}
        aria-label={title + " interactive demo"}
        className={s.demo}
        onClose={() => set(false)}
      >
        <div className={s.demoBar}>
          <Link href={"/projects/" + slug}>
            {title} <ArrowUpRight size={16} />
          </Link>
          <button
            onClick={() => dialog.current?.close()}
            aria-label="Close demo"
          >
            <X size={18} />
          </button>
        </div>
        {open && <Lab slug={slug} />}
      </dialog>
    </>
  );
}
