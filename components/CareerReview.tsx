import { CvIndex } from "./Explore";
import Image from "next/image";
import Link from "next/link";
import {
  education,
  expertise,
  roles,
  studyLinks,
  workLinks,
  careerEvidence,
} from "@/lib/career";
import { profile } from "@/data/profile";
import { PrintCV } from "./CareerMap";
import { CareerAsk } from "./CareerAsk";
import css from "./Career.module.css";

export function ContactLinks() {
  return (
    <div className={css.links}>
      <a href={"mailto:" + profile.email}>{profile.email}</a>
      <a href={profile.github}>GitHub ↗</a>
      <a href={profile.linkedIn}>LinkedIn ↗</a>
    </div>
  );
}

function SchoolLeadership() {
  return (
    <section className={css.school} id="school">
      <div>
        <p className="eyebrow">
          Bal Bharati Public School · Kharghar, Navi Mumbai
        </p>
        <h2>From House Captain to Vice President</h2>
        <p>
          I joined Bal Bharati in nursery and stayed through Class XII, taking
          both my Class X and XII board exams under the Central Board of
          Secondary Education (CBSE).
        </p>
        <h3>Kanishka House</h3>
        <ol>
          {[
            "Assistant Discipline Captain",
            "Assistant House Captain",
            "House Captain",
          ].map((role, i) => (
            <li key={role}>
              <span>Class {["IX", "X", "XI"][i]}</span>
              {role}
            </li>
          ))}
        </ol>
      </div>
      <figure id="alumni">
        <Image
          width={1100}
          height={544}
          src="/work/alumni-2026.webp"
          alt="Group photograph from Bal Bharati Public School’s 2026 Alumni Meet"
          unoptimized
        />
        <figcaption>
          <strong>18 April 2026 · Alumni Meet</strong>
          <p>
            I returned to school for our second alumni meet. That evening, we
            formed the school’s first Alumni Association, and I was elected Vice
            President of its founding Executive Committee.
          </p>
          <a href="/Alumni-Meet-2026.pdf" target="_blank" rel="noreferrer">
            Read the school circular (PDF) ↗
          </a>
          <p>
            <Link href="/projects#bbps-alumni-portal" prefetch={false}>
              Explore the alumni portal I built ↗
            </Link>
          </p>
        </figcaption>
      </figure>
    </section>
  );
}
export function CareerReview({ printable = false }: { printable?: boolean }) {
  return (
    <main className={"page " + css.review}>
      <p className="eyebrow">
        {printable ? "Curriculum vitae" : "Quick review"} · India
      </p>
      <h1>Mrityunjay Sahoo</h1>
      <h2>Machine Learning Engineer</h2>
      <p>
        At Volkswagen, I wanted Audi engineers to be able to check an answer
        against a repair record. In my independent research, I ask a related
        question. How do we know an AI system can handle a problem it hasn’t
        seen before?
      </p>
      <ContactLinks />
      <div className="actions">
        {printable ? (
          <PrintCV />
        ) : (
          <Link className="button" href="/cv">
            View CV
          </Link>
        )}
        {careerEvidence.cvUrl && (
          <a href={careerEvidence.cvUrl} download>
            Download portfolio CV
          </a>
        )}
        <Link href="/experience">Explore the work →</Link>
        {!printable && <Link href="#ask">Ask Mrityunjay →</Link>}
      </div>

      {!printable && (
        <div className={css.academic}>
          <div>
            <p className="eyebrow">Independent research · MathDial</p>
            <h2>How many test problems were new?</h2>
            <p>
              MathDial contains conversations between maths tutors and students.
              With AI assistance, I compared its training and test examples by
              problem ID. Only 76 of 394 test problems were absent from
              training. A new conversation can still contain a familiar problem.
            </p>
            <div className={css.links}>
              <Link href="/read/productivity-learning#page-8">
                Inspect the analysis →
              </Link>
              <Link href="/research">All case studies →</Link>
            </div>
          </div>
          <Link href="/nano-epl">
            <Image
              width={1190}
              height={820}
              src="/work/nano-certificate.webp"
              alt="NIIT University winning certificate, Nano-EL Premiere League 2019"
              unoptimized
            />
            <b>Nano EPL winner · 2019 ↗</b>
            <span>
              NIIT University’s Erasmus+ funded Nano-Electronics Project
              inspired the competition.
            </span>
          </Link>
        </div>
      )}
      {!printable && <SchoolLeadership />}
      {!printable && (
        <details open className={css.intro} id="early-years">
          <summary>Before engineering · Navi Mumbai to Neemrana</summary>

          <p>
            My story began in 2001 in Kharghar, Navi Mumbai. I love football and
            the conversations that start around a game. These days the same
            match can leave me with a computer vision question. How do you
            follow the ball when it disappears behind a player?
          </p>
          <p>
            At NIIT University, programming gave me a way to test ideas with
            data. Curating TEDx talks gave me a different kind of practice. I
            had to listen closely to a speaker explaining an unfamiliar subject,
            then think about what an audience needed to follow along.
          </p>
        </details>
      )}
      {printable && <CvIndex />}
      <section id="experience">
        <h2>Experience</h2>
        {roles.map((role) => (
          <article key={role.id} className={css.entry}>
            <div>
              <b>{role.dates}</b>
              <br />
              {role.place}
            </div>
            <div>
              <h3>
                <Link href={"/experience#" + role.id}>{role.company}</Link>
              </h3>
              <b>{role.title}</b>
              <p>{role.intro}</p>
            </div>
          </article>
        ))}
      </section>
      <section id="education">
        <h2>Education</h2>
        <h3>
          {education.institution} · {education.period}
        </h3>
        <p>
          {education.degree} · {education.place}.
        </p>
        <p>
          My industry practice project (NU 402) covered client requests,
          assessment blueprints, assessment creation, report configuration and
          data analysis for Mettl.
        </p>
        <p>
          <b>Coursework</b> · {education.coursework.join(", ")}.
        </p>
        {printable && (
          <p>
            <b>Bal Bharati Public School, Kharghar, Navi Mumbai</b> · Nursery to
            Class XII · CBSE Class X and XII board examinations.{" "}
            <Link href="/about#school">Kanishka House Captain, Class XI ↗</Link>
          </p>
        )}
      </section>
      <section id="expertise">
        <h2>Technical expertise</h2>
        <p>
          In retrieval-augmented generation (RAG), I’ve worked with both
          document search and{" "}
          <Link href="/experience#latent">entity-aware Graph-RAG</Link>. My work
          on agents has taken me from Semantic Kernel for ESG data collection to
          financial tools with explicit limits on what an agent can propose.
        </p>
        {expertise.map(([area, tools, href, context]) => (
          <div className={css.entry} key={area}>
            <b>{area}</b>
            <div>
              {tools}
              <br />
              <Link href={href}>{context} →</Link>
            </div>
          </div>
        ))}
        <p>
          I’m exploring computer vision, multimodal intelligence and interactive
          robotics through independent studies. I want to deepen that work
          through advanced study in AI and data engineering.
        </p>
      </section>
      {(
        [
          ["Selected projects", workLinks],
          ["Independent case studies", studyLinks],
        ] as const
      ).map(([title, links]) => (
        <section
          id={title === "Selected projects" ? "work" : "studies"}
          key={title}
        >
          <h2>{title}</h2>
          <div className={css.links}>
            {links.map(([label, href]) => (
              <Link key={href} href={href}>
                {label} →
              </Link>
            ))}
          </div>
        </section>
      ))}
      <section id="leadership">
        <h2>Leadership & recognition</h2>
        <p>
          <b>Vice President · Founding Executive Committee</b>
          <br />
          Bal Bharati Public School Alumni Association, Navi Mumbai · Elected 18
          April 2026.{" "}
          <a href="/Alumni-Meet-2026.pdf" target="_blank" rel="noreferrer">
            School circular (PDF) ↗
          </a>
        </p>
        <p>
          At Volkswagen I co-led AI Shots with the AI Centre of Excellence team.
          In the first episode, I presented how AI evolved from rule-based
          systems to large language models. I led and hosted Tech Bytes, a
          weekly hour of talks by colleagues, each typically around twenty
          minutes.
        </p>
        <p>
          As an AOE member I received an AOE badge. I helped organise a
          hackathon, built the team website and developed smaller experimental
          projects for the AI research team.
        </p>
        <p>
          Volkswagen recognised my work with the Debutant Award (Q2 2024),
          Innovation Award, Achievers Award, Living the COOL Culture Award and
          Star AOE Certificate of Appreciation.
        </p>
        <Link href="/experience#leadership">Visit the leadership hub →</Link>
        <p>
          My team won the 2019{" "}
          <Link href="/nano-epl">
            Nano-Electronics Premier League (Nano EPL)
          </Link>
          . NIIT University’s Nano-Electronics Project, co-funded by Erasmus+,
          inspired the competition.
        </p>
        <p>
          I joined the TEDxNIITUniversity CEM team in 2019 and became Lead
          Curator in 2020. I reviewed each talk with the speaker’s intentions,
          the audience and the university’s expectations in mind.
        </p>
      </section>
      {!printable && <CareerAsk />}
    </main>
  );
}
