"use client";

import { useState } from "react";
import styles from "@/app/research/research.module.css";

function Slider({
  title,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "",
}: {
  title: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}) {
  return (
    <label>
      <span>{title}</span>
      <strong>
        {value}
        {unit}
      </strong>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={title}
        aria-valuetext={value + unit}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
      />
    </label>
  );
}

function Bars({ rows }: { rows: [string, number][] }) {
  const peak = Math.max(...rows.map(([, value]) => value));
  return (
    <div className={styles.bars}>
      {rows.map(([name, value]) => (
        <div key={name}>
          <span>{name}</span>
          <div aria-hidden="true">
            <div style={{ width: `${(100 * value) / peak}%` }} />
          </div>
          <strong>{value.toLocaleString("en-US")}</strong>
        </div>
      ))}
    </div>
  );
}

const audit: { name: string; rows: [string, number][]; explanation: string }[] =
  [
    {
      name: "Dialogues",
      rows: [
        ["Training", 2262],
        ["Test", 599],
      ],
      explanation:
        "2,861 conversations across both splits. A problem can appear in multiple conversations.",
    },
    {
      name: "Unique questions",
      rows: [
        ["Test dialogues", 599],
        ["Test IDs", 394],
      ],
      explanation:
        "Counting each question only once turns 599 test conversations into 394 distinct problems.",
    },
    {
      name: "Shared questions",
      rows: [
        ["Shared IDs", 318],
        ["Test-only IDs", 76],
      ],
      explanation:
        "Of 394 distinct maths problems used for testing, 318 (80.7%) also appeared in training conversations. A tutor could encounter a familiar problem in a new dialogue.",
    },
    {
      name: "Test only",
      rows: [
        ["Test-only IDs", 76],
        ["Their dialogues", 241],
      ],
      explanation:
        "To test the tutor on problems absent from training, evaluate the 241 conversations about these 76 problems separately.",
    },
  ];

function MathDial() {
  const [index, setIndex] = useState(2);
  return (
    <>
      <h2>Inside MathDial</h2>
      <div className={styles.switches}>
        {audit.map(({ name }, i) => (
          <button
            key={name}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <Bars rows={audit[index].rows} />
        <p>{audit[index].explanation}</p>
      </div>
    </>
  );
}

function Tabletop() {
  const [angle, setAngle] = useState(0);
  const [cost, setCost] = useState(10);
  const policies = [0, 1, 3, 9, 20].map((errors, index) => {
    const accepted = (index + 1) * 20;
    return { accepted, errors, total: 100 - accepted + errors * cost };
  });
  const minimum = Math.min(...policies.map((p) => p.total));
  const occluded = Math.abs(angle) < 24;
  return (
    <>
      <h2>Which mug is by the tray?</h2>
      <div className={styles.viewport} aria-hidden="true">
        <div
          className={styles.desk}
          style={{ transform: `rotateX(67deg) rotateZ(${angle}deg)` }}
        >
          <div className={styles.tray} />
          {[1, 2].map((number) => (
            <div
              key={number}
              className={styles.mug}
              style={{
                top: number === 1 ? "12%" : "61%",
                transform: `rotateZ(${-angle}deg) rotateX(-67deg)`,
              }}
            />
          ))}
        </div>
      </div>
      <Slider
        title="Camera angle"
        min={-70}
        max={70}
        unit="°"
        value={angle}
        onChange={setAngle}
      />
      <p aria-live="polite">
        {occluded
          ? "The front mug partly hides the other mug. Rotate the view to separate them."
          : "Two mugs flank the same tray. A clearer view still leaves the instruction ambiguous."}
      </p>
      <h3>Ask or act?</h3>
      <p>
        Fictional example. Asking costs one unit and resolves all ambiguity. A
        correct choice costs zero. Adjust the assumptions independently of the
        camera.
      </p>
      <p>
        Figures 6–7 · 100 fictional requests. Total cost = clarifications +
        mistakes × cost per mistake.
      </p>
      <Slider
        title="Cost of a mistake"
        min={1}
        max={20}
        unit=" units"
        value={cost}
        onChange={setCost}
      />
      <Bars
        rows={policies.map((p) => [
          p.accepted + " accepted · " + p.errors + " errors",
          p.total,
        ])}
      />
      <output>
        Lowest cost of {minimum} units when accepting{" "}
        {policies
          .filter((p) => p.total === minimum)
          .map((p) => p.accepted)
          .join(" or ")}{" "}
        requests.
      </output>
    </>
  );
}

function Retail() {
  const [share, setShare] = useState(86);
  const [growth, setGrowth] = useState(6);
  const change = ((100 + growth) * share) / 91 - 100;
  const threshold = (91 / share - 1) * 100;
  return (
    <>
      <h2>Reported stores across three networks</h2>
      <Bars
        rows={[
          ["FY24", 1386],
          ["FY25", 3351],
          ["FY26", 4525],
        ]}
      />
      <h3>Can sales rise as share falls?</h3>
      <p>
        Assume neighbourhood sellers start with ₹91 of every ₹100 spent, as in
        the study. Try a fictional new market share and a change in the total
        market.
      </p>
      <Slider
        title="New share"
        min={50}
        max={100}
        step={0.1}
        unit="%"
        value={share}
        onChange={setShare}
      />
      <Slider
        title="Market growth"
        min={-20}
        max={100}
        step={0.1}
        unit="%"
        value={growth}
        onChange={setGrowth}
      />
      <output>
        Sales change by {change > 0 ? "+" : ""}
        {change.toFixed(2)}%. Break-even market growth is {threshold.toFixed(1)}
        %.
      </output>
      <p>
        Break-even growth = (initial share ÷ new share − 1) × 100. A bigger
        market can offset a smaller share.
      </p>
    </>
  );
}

export default function ResearchExhibit({ slug }: { slug: string }) {
  if (slug === "productivity-learning") return <MathDial />;
  if (slug === "humanoid-perception") return <Tabletop />;
  return <Retail />;
}
