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
          As Kanishka House Captain I helped organise school activities. Years
          later, the question was how to keep classmates connected once we had
          all left.
        </p>
        <Link href="/projects#bbps-alumni-portal">
          See the community platform →
        </Link>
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
const curriculum = [
  [
    "Mathematics and probability",
    "MAT 101 · Algebra & Differential Equations",
    "MAT 112 · Calculus",
    "CS 232 · Discrete Mathematics",
    "MAT 221 · Probability and Random Process",
  ],
  [
    "Algorithms and software",
    "CS 102 · Data Structures",
    "CS 201 · Design & Analysis of Algorithms",
    "CS 251 · Object Oriented Programming",
    "CS 301 · Software Engineering",
    "CS 302 · Theory of Computation",
  ],
  [
    "Data, systems and networks",
    "CS 231 · Database Management Systems",
    "CS 211 · Operating System",
    "CS 261 · Computer Network",
    "CS 241 · Introduction to Communication System",
    "CS 3132 · Cloud Computing Concepts",
  ],
  [
    "Machine learning and perception",
    "CS 322 · Artificial Intelligence",
    "CS 4131 · Machine Learning",
    "CS 4271 · Neural Networks and Deep Learning",
    "EL 302 · Digital Image Processing",
    "CS 4111 · Computer Vision",
    "CS 4261 · Natural Language Processing & Text Analytics",
  ],
  [
    "Research and capstones",
    "NU 302 · R&D Project",
    "CS 392 · Capstone Project I",
    "CS 4191 · Capstone Project II",
  ],
];
function Coursework() {
  return (
    <div className={css.courses}>
      <p>
        Selected modules · 4 NIIT credits each. Industry Practice carried 20
        credits.
      </p>
      {curriculum.map(([title, ...subjects]) => (
        <details key={title}>
          <summary>{title}</summary>
          <ul>
            {subjects.map((subject) => (
              <li key={subject}>{subject}</li>
            ))}
          </ul>
        </details>
      ))}
      <article id="perfect-price">
        <p className="eyebrow">Team capstone · September – December 2022</p>
        <h3>Perfect Price</h3>
        <p>
          Our team of five built a way to compare Amazon India and Flipkart
          prices in one search. I worked mainly on the Python backend,
          contributed to the interface and coordinated the demo. We organised
          the presentation around one shopper’s search so each teammate could
          explain where their work fit.
        </p>
      </article>
    </div>
  );
}
export function CareerReview({ printable = false }: { printable?: boolean }) {
  return (
    <main className={"page " + css.review}>
      <p className="eyebrow">
        {printable ? "Curriculum vitae" : "Academic profile"} · India
      </p>
      <h1>Mrityunjay Sahoo</h1>
      <h2>Machine Learning Engineer</h2>
      <p>
        At Audi, an engineer needed to check the exact page behind an answer.
        Today I build assistants at Momentum, where a person’s access to that
        page can change during a conversation. When should an assistant answer,
        ask for clarification or stop?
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

      {printable && <CvIndex />}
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
        {printable ? (
          <p>
            <b>Coursework</b> · {education.coursework.join(", ")}.
          </p>
        ) : (
          <Coursework />
        )}
      </section>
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
          <Link href="/research/productivity-learning" className={css.audit}>
            <span>MathDial · Problem IDs</span>
            <strong>318 / 394</strong>
            <span>test problems also occurred in training</span>
            <i aria-hidden="true" />
            <span>76 test-only problems · 241 dialogues</span>
            <b>Review the method and code →</b>
          </Link>
        </div>
      )}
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
              <p>
                {role.intro}
                {printable &&
                  role.id === "volkswagen" &&
                  " US stakeholders reported 80% less search time with Digital Library. Audi maintenance staff reported about 10% less lookup time."}
                {printable &&
                  role.id === "latent" &&
                  " Internal testing showed 15% higher retrieval relevance than our previous RAG pipeline. ESG stakeholders reported 20% less manual work."}
              </p>
            </div>
          </article>
        ))}
      </section>
      {!printable && (
        <div className={css.links}>
          <Link href="/experience#international">
            International collaboration →
          </Link>
          <Link href="/experience#leadership">AI Shots and Tech Bytes →</Link>
        </div>
      )}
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
          I co-hosted Volkswagen’s annual awards and recognition ceremony with a
          colleague. I also co-led AI Shots with the AI Centre of Excellence
          team. In the first episode, I presented how AI evolved from rule-based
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
      {!printable && <SchoolLeadership />}
      {!printable && (
        <details className={css.intro} id="early-years">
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
      {!printable && (
        <section id="goals">
          <p className="eyebrow">Looking ahead</p>
          <h2>From the lab to a company of my own</h2>
          <p>
            I want to spend the next five years working in a frontier AI lab.
            I’m especially interested in how teams test what an assistant does
            when its evidence changes. Eventually, I want to start a company and
            take a product from the first conversation with a user through to
            the day they rely on it.
          </p>
          <Link href="/contact">Get in touch →</Link>
        </section>
      )}
      {!printable && <CareerAsk />}
    </main>
  );
}
