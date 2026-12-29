"use client";
import Image from "next/image";
import { useState } from "react";
import { Trophy } from "lucide-react";
import s from "./Portfolio.module.css";

const archive = [
  [
    "Wristband",
    "h1.jpg",
    "Our original 2019 renders of the Healistic H1 in three colours.",
  ],
  [
    "Sensors",
    "side.jpg",
    "We explored five measurements — heart rate, blood pressure, temperature, glucose and alcohol. The team considered how to fit the sensors into a wearable band.",
  ],
  [
    "App",
    "health.png",
    "Our app concept showed readings over time. In my pitch slides, I traced the proposed path from the wristband to the phone and on to a chosen emergency contact.",
  ],
];
export function Nano() {
  const [index, set] = useState(0);
  const [, src, text] = archive[index];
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
              aria-pressed={i === index}
              onClick={() => set(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <figure aria-live="polite">
          <div key={src}>
            <Image
              fill
              unoptimized
              alt={archive[index][0] + " design from the Healistic H1 archive"}
              src={"/work/" + src}
            />
          </div>
          <figcaption>{text}</figcaption>
        </figure>
        <small>
          Student design concept · Illustrative readings · No clinical
          validation claimed
        </small>
      </div>
    </section>
  );
}
