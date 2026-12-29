import { profile } from "@/data/profile";
import { Board, Gallery, Timeline } from "@/components/Portfolio";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import s from "@/components/Portfolio.module.css";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <main className={s.home}>
      <section className={s.sky}>
        <div className={s.hero}>
          <div className={s.copy}>
            <span className={s.label}>Machine Learning Engineer · India</span>
            <h1>
              Mrityunjay
              <br />
              Sahoo<span>.</span>
            </h1>
            <p>
              I build AI systems that help people find answers, from Audi
              engineers searching repair records to legal teams tracing contract
              clauses.
            </p>
            <div className={s.links}>
              <a href="#work">
                My work <ArrowDown />
              </a>
              <Link href="/journey#home">
                Explore my journey <ArrowUpRight />
              </Link>
            </div>
            <div className={s.social}>
              <a href="/Mrityunjay-Sahoo-CV.pdf" download>
                Download CV ↓
              </a>
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedIn}>LinkedIn</a>
              <a href={"mailto:" + profile.email}>Email</a>
            </div>
          </div>
          <Board />
        </div>
      </section>
      <Gallery />
      <Timeline />
      <section className={s.end}>
        <span className={s.label}>Independent research</span>
        <h2>
          What sticks after
          <br />
          the AI goes away?
        </h2>
        <p>
          I study learning with AI, robot perception and the impact of quick
          commerce on local shops.
        </p>
        <div className={s.links}>
          <Link href="/research">
            Read the studies <ArrowUpRight />
          </Link>
          <Link href="/contact">
            Get in touch <ArrowUpRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
