"use client";

import { useState } from "react";
import css from "./Career.module.css";

const places = [
  {
    label: "India",
    x: 379,
    y: 110,
    role: "Home base",
    detail:
      "I studied in Neemrana, then worked from Gurugram, Pune and Mumbai.",
  },
  {
    label: "Germany",
    x: 282,
    y: 66,
    role: "Industrial AI",
    detail:
      "From Pune, I worked with colleagues at Audi’s Neckarsulm plant on Maintenance Copilot.",
  },
  {
    label: "United States",
    x: 103,
    y: 82,
    role: "Document intelligence",
    detail:
      "I collaborated remotely with American clients on Digital Library at Volkswagen.",
  },
  {
    label: "South Africa",
    x: 303,
    y: 185,
    role: "AI and data engineering",
    detail:
      "From India, I work with South African management, colleagues and clients at Momentum.",
  },
];

export function CareerMap() {
  const [index, setIndex] = useState(1);
  const current = places[index];
  return (
    <section className={css.map}>
      <svg
        viewBox="0 0 540 230"
        role="img"
        aria-label="Collaboration routes from India to Germany, the United States and South Africa"
      >
        <defs>
          <pattern
            id="mapgrid"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="9" cy="9" r="1" fill="#596170" />
          </pattern>
        </defs>
        <rect width="540" height="230" fill="url(#mapgrid)" />
        {places.slice(1).map((p) => (
          <path
            key={p.label}
            d={
              "M379 110 Q" +
              (379 + p.x) / 2 +
              " " +
              (Math.min(110, p.y) - 72) +
              " " +
              p.x +
              " " +
              p.y
            }
            stroke={current === p || !index ? "#ff6675" : "#727a89"}
            strokeWidth="2"
            className={current === p || !index ? css.route : ""}
            fill="none"
          />
        ))}
        {places.map((p) => (
          <g key={p.label} transform={"translate(" + p.x + " " + p.y + ")"}>
            <circle r="6" fill={p === current ? "#ff6675" : "#ffb86b"} />
            <text y="24" textAnchor="middle" fill="white" fontSize="15">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      <div>
        <div className={css.choices}>
          {places.map(({ label }, i) => (
            <button
              key={label}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          <b>{current.role}</b>
          <br />
          {current.detail}
        </p>
      </div>
    </section>
  );
}

export function PrintCV() {
  return (
    <button className="button" onClick={() => window.print()}>
      Print or save as PDF
    </button>
  );
}
