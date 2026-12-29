"use client";
import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { Trophy } from "lucide-react";
import s from "./Portfolio.module.css";

const archive = [
  [
    "Certificate",
    "nano-certificate.webp",
    "NIIT University · Certificate of Recognition · 2019. The handwritten name reads Mrityunjay Manoj Kumar.",
  ],
  [
    "Wristband",
    "nano-h1.webp",
    "Our original 2019 renders of the Healistic H1 in three colours.",
  ],
  [
    "Sensors",
    "nano-side.webp",
    "We explored five measurements — heart rate, blood pressure, temperature, glucose and alcohol. The team considered how to fit the sensors into a wearable band.",
  ],
  [
    "App",
    "nano-health.webp",
    "Our app concept showed readings over time. In my pitch slides, I traced the proposed path from the wristband to the phone and on to a chosen emergency contact.",
  ],
];
function subscribe(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}
export function Nano() {
  const [choice, set] = useState<number | null>(null);
  const start = useSyncExternalStore(
    subscribe,
    () => (location.hash === "#wristband" ? 1 : 0),
    () => 0,
  );
  const index = choice ?? start;
  const [, , text] = archive[index];
  return (
    <section id="nano-epl" className={s.nano}>
      <div>
        <span className={s.label}>NIIT University · Neemrana · 2019</span>
        <h1>
          Nano EPL
          <br />
          <em>Winners.</em>
        </h1>
        <p>
          In my first year, eleven of us formed Healistic Technologies. We asked
          how a wristband could help someone monitor their health from home. Our
          answer was the <strong>Healistic H1</strong>, a wearable concept
          paired with a mobile app.
        </p>
        <h2>My role as Workflow Manager</h2>
        <p>
          I coordinated the sensor research. Each teammate investigated a sensor
          and shared their findings in our meetings. I made sure everyone
          understood how the other pieces worked so we could present one
          coherent design.
        </p>
        <div className={s.award}>
          <Trophy aria-hidden />{" "}
          <div>
            <strong>Nano-EL Premiere League 2019 · Winning team</strong>
            <p>
              NIIT University’s certificate credits its Nano-Electronics
              Project, funded by the European Union’s Erasmus+ programme, as the
              inspiration for the competition.
            </p>
          </div>
        </div>
      </div>
      <div>
        <div className={s.filters}>
          {archive.map(([label], i) => (
            <button
              key={label}
              id={label.toLowerCase()}
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <figure aria-live="polite">
          <div>
            {archive.map(([label, src], i) => (
              <Image
                key={src}
                fill
                unoptimized
                loading="eager"
                fetchPriority={i === index ? "high" : "low"}
                aria-hidden={i !== index}
                style={{ opacity: i === index ? 1 : 0 }}
                alt={
                  i === 0
                    ? "NIIT University certificate recognising Mrityunjay Manoj Kumar as a winner of Nano-EL Premiere League 2019"
                    : label + " design from the Healistic H1 archive"
                }
                src={"/work/" + src}
              />
            ))}
          </div>
          <figcaption>{text}</figcaption>
        </figure>
        {index === 0 ? (
          <a href="/work/nano-award.jpg" target="_blank" rel="noreferrer">
            Open full-size certificate ↗
          </a>
        ) : (
          <small>
            Student design concept · Illustrative readings · No clinical
            validation claimed
          </small>
        )}
      </div>
    </section>
  );
}
