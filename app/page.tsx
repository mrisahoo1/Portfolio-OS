import { Nano } from "@/components/Nano";
import { profile } from "@/data/profile";
import { Board, Gallery, Timeline } from "@/components/Portfolio";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import s from "@/components/Portfolio.module.css";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <main className={s.home}>
      <section className={s.sky}>
        <div className={s.hero}>
          <div aria-hidden="true" className={s.spark} />
          <div data-stop="" className={s.copy}>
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
              <a href="#nano-epl">Nano EPL ↘</a>
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedIn}>LinkedIn</a>
              <a href={"mailto:" + profile.email}>Email</a>
            </div>
          </div>
          <Board />
          <div className={s.band} aria-hidden="true">
            Machine learning ✳ Retrieval ✳ Computer vision ✳ Machine learning ✳
            Retrieval ✳
          </div>
          <div className={s.reel} data-stop="">
            <div>
              <span className={s.label}>01 / 02 · FruitLocal</span>
              <h2>
                One mango.
                <br />
                Two buyers.
              </h2>
              <p>
                Who gets the last one? I built a reservation system that holds
                stock during checkout and releases it when the timer runs out.
              </p>
              <Link href="/projects/fruitlocal">Inside FruitLocal ↗</Link>
            </div>
            <Link href="/projects/fruitlocal" className={s.monitor}>
              <Image
                unoptimized
                width={1280}
                height={800}
                src="/work/fruitlist.webp"
                alt="Browse FruitLocal’s catalogue"
              />
            </Link>
          </div>
          <div className={s.reel} data-stop="">
            <div>
              <span className={s.label}>02 / 02 · RAG Battle Arena</span>
              <h2>
                Same query.
                <br />
                Different answers.
              </h2>
              <p>
                I built a way to compare four search strategies side by side and
                trace each answer to the passage it used.
              </p>
              <Link href="/projects/rag-battle-arena">
                See the comparison ↗
              </Link>
            </div>
            <Link href="/projects/rag-battle-arena" className={s.monitor}>
              <Image
                unoptimized
                width={1366}
                height={860}
                src="/work/compare.webp"
                alt="Retrieval results from RAG Battle Arena"
              />
            </Link>
          </div>
        </div>
      </section>
      <Gallery />
      <Nano />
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
