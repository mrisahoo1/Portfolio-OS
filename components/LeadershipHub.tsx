"use client";
import { useState } from "react";
import {
  Mail,
  Mic,
  Clock,
  FlaskConical,
  Award,
  Monitor,
  Trophy,
} from "lucide-react";
import { episodes, prototypes, awards } from "@/data/journey";
const names = [
  "AI Shots",
  "Tech Bytes",
  "Research",
  "AOE",
  "Initiatives",
  "Recognition",
];
const icons = [Mic, Clock, FlaskConical, Award, Monitor, Trophy];
export function LeadershipHub({
  initial = 0,
  onLetter,
}: {
  initial?: number;
  onLetter?: (value: boolean) => void;
}) {
  const [active, set] = useState(initial === 6 ? 5 : initial),
    [letter, read] = useState(initial === 6);
  return (
    <div className="hub">
      <div
        key={active}
        className={"broadcast broadcast" + active}
        aria-hidden="true"
      >
        {Array.from({ length: 35 }, (_, i) => (
          <i
            key={i}
            style={{
              height: 18 + Math.abs(Math.sin(i * 32)) * 81 + "%",
              animationDelay: -i * 0.17 + "s",
            }}
          />
        ))}
      </div>
      <div className="actions">
        {names.map((n, i) => {
          const Icon = icons[i];
          return (
            <button
              key={n}
              aria-pressed={i === active}
              onClick={() => {
                set(i);
                read(false);
                onLetter?.(false);
              }}
            >
              <Icon size={16} />
              {n}
            </button>
          );
        })}
      </div>
      {active === 0 && (
        <>
          <h3>Making artificial intelligence more accessible</h3>
          <p>
            I co-organised AI Shots with a colleague and presented the opening
            episode on how AI evolved from rule-based systems to large language
            models.
          </p>
          <p>
            We travelled to our Gurugram and Bengaluru offices to interview
            specialists and help them turn their expertise into short
            presentations. I helped select topics and speakers, shape scripts,
            schedule shoots and edit the episodes.
          </p>
          {episodes.map((e) => (
            <a key={e.url} className="button" href={e.url}>
              Watch the inaugural episode ↗
            </a>
          ))}
        </>
      )}
      {active === 1 && (
        <>
          <h3>An hour of shared curiosity</h3>
          <p>
            I led and hosted Tech Bytes every week. Colleagues had around twenty
            minutes each to share an experiment or discovery. Someone else’s
            curiosity could give me a whole new subject to explore.
          </p>
        </>
      )}
      {active === 2 && (
        <>
          <h3>Experiments alongside production</h3>
          <p>
            I developed several smaller projects for the AI research team. Rapid
            prototypes let us explore emerging ideas and judge which approaches
            were worth a deeper investigation.
          </p>
          {prototypes.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </>
      )}
      {active === 3 && (
        <>
          <h3>AOE membership</h3>
          <p>
            As an AOE member I contributed to technical and organisational
            activities with colleagues. I received an AOE badge for membership
            and a separate Star AOE Certificate of Appreciation.
          </p>
        </>
      )}
      {active === 4 && (
        <>
          <details>
            <summary>Hackathon workstation</summary>I helped organise a
            hackathon that brought colleagues together around technology.
          </details>
          <details>
            <summary>Website terminal</summary>I built a website for my
            organisation alongside my core engineering work.
          </details>
        </>
      )}
      {active === 5 && (
        <>
          <h3>Recognition</h3>
          <ul>
            {awards.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <button
            aria-expanded={letter}
            onClick={() => {
              read(!letter);
              onLetter?.(!letter);
            }}
          >
            <Mail size={20} />A letter home
          </button>
          {letter && (
            <blockquote className="letter">
              When Volkswagen recognised my work, some of the letters were
              addressed to my family. I have kept them. Receiving an award was
              special, but seeing the people who supported me being acknowledged
              made the experience even more meaningful.
            </blockquote>
          )}
        </>
      )}
      <p className="muted">
        At Volkswagen, I learnt how to build AI applications for real industrial
        and enterprise problems. I also discovered how much I enjoyed creating
        opportunities for people to explore technology together.
      </p>
    </div>
  );
}
