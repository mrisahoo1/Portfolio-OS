"use client";

import { useState } from "react";
import {
  allocate,
  assistantReply,
  manual,
  monthlyIncome,
  rankManual,
} from "@/lib/careerLab";
import css from "./Career.module.css";

const machines = [
  [
    "Line motor",
    "abnormal vibration",
    "An earlier shift reported the same vibration flag.",
    "M-02 groups vibration alerts by machine and shift.",
  ],
  [
    "Packing cell",
    "a missing scan",
    "A previous order also had a missing scan.",
    "P-08 indexes scan exceptions by order.",
  ],
];

function Factory() {
  const [machine, setMachine] = useState(0);
  const [searched, setSearched] = useState(false);
  const [name, issue, record, page] = machines[machine];
  return (
    <>
      <h3>Maintenance Copilot</h3>
      <p>
        Illustrative reconstruction of a production project. These machines,
        records and manuals are fictional.
      </p>
      <div className={css.choices}>
        {machines.map(([label], index) => (
          <button
            key={label}
            aria-pressed={machine === index}
            onClick={() => {
              setMachine(index);
              setSearched(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <p>
        The {name.toLowerCase()} reports {issue}. Have similar incidents
        occurred before?
      </p>
      <button onClick={() => setSearched(true)}>Ask Maintenance Copilot</button>
      <div aria-live="polite">
        {searched && (
          <>
            <ol className={css.flow}>
              <li>{name}</li>
              <li>Search records</li>
              <li>Match manual</li>
              <li>Compose answer</li>
            </ol>
            <p>
              I found a similar report for this machine [1]. Its manual
              documents this category of alert [2]. The cause remains unknown.
            </p>
            <details>
              <summary>[1] Shift history</summary>
              {record}
            </details>
            <details>
              <summary>[2] Equipment manual</summary>
              {page}
            </details>
            <p>
              Retrieval filters the incident history by machine and alert. The
              assistant combines that evidence with the matching manual passage.
            </p>
          </>
        )}
      </div>
    </>
  );
}

const stages = [
  "Ingest",
  "Extract",
  "Index",
  "Retrieve",
  "Rerank",
  "Answer",
  "Cite",
];

function Library() {
  const [query, setQuery] = useState(
    "How long should we keep inspection records?",
  );
  const [stage, setStage] = useState(0);
  const ranked = rankManual(query);
  const best = ranked[0];
  const [source, setSource] = useState(best.title);
  const sorted = [...ranked].sort(
    (a, b) => b.lexical - a.lexical || a.title.localeCompare(b.title),
  );
  return (
    <>
      <h3>Inside a RAG system</h3>
      <p>
        Digital Library simulation · fictional regulations and local word
        matching. Here a small synonym list stands in for learned embeddings.
      </p>
      <label>
        Ask about reporting, retention or delivery
        <input
          value={query}
          type="search"
          maxLength={200}
          onChange={(e) => {
            setQuery(e.target.value);
            setStage(0);
          }}
        />
      </label>
      <div className={css.choices}>
        {stages.map((title, index) => (
          <button
            key={title}
            aria-pressed={stage === index}
            onClick={() => {
              setStage(index);
              setSource(best.title);
            }}
          >
            {index + 1}. {title}
          </button>
        ))}
      </div>
      <div aria-live="polite" className={css.readout}>
        {stage === 0 && (
          <div className={css.paper}>
            <b>Dispatch code · V2 · page 4</b>
            <p>{manual[0].text}</p>
            <table>
              <caption>Record schedule</caption>
              <tbody>
                <tr>
                  <th>Inspection logs</th>
                  <td>Six months</td>
                </tr>
              </tbody>
            </table>
            <p>
              The supervisor must report a failed inspec-
              <br />
              tion within two days.
            </p>
          </div>
        )}
        {stage === 1 && (
          <>
            <p>
              Simulated OCR joins broken words, converts the table into a
              sentence and retains the page reference for each chunk.
            </p>
            {manual.map((item) => (
              <p key={item.title}>
                <b>V2 · p.4 · {item.title}</b>
                <br />
                {item.text}
              </p>
            ))}
          </>
        )}
        {stage === 2 && (
          <>
            <p>
              Each section has a searchable text field and one conceptual
              coordinate per topic. A 1 marks the matching topic in delivery,
              retention, reporting order.
            </p>
            {manual.map((item, i) => (
              <p key={item.title}>
                {item.title} · [
                {manual.map((_, j) => Number(i === j)).join(", ")}] ·{" "}
                {item.concepts.join(", ")}
              </p>
            ))}
          </>
        )}
        {stage === 3 && (
          <>
            <p>
              Compare exact words with related concepts. Try replacing “keep”
              with “retain”.
            </p>
            {sorted.map((item) => (
              <p key={item.title}>
                {item.title} · {item.lexical} exact · {item.synonyms} related
              </p>
            ))}
          </>
        )}
        {stage === 4 && (
          <>
            <p>
              For this example, each related concept adds two points to the
              exact match count. A stronger conceptual match can move a passage
              up.
            </p>
            {ranked.map((item, index) => (
              <p key={item.title}>
                #{sorted.indexOf(item) + 1} → #{index + 1} · {item.title} ·{" "}
                {item.score} points
              </p>
            ))}
          </>
        )}
        {stage === 5 &&
          (best.score ? (
            <>
              <p>Closest passage · {best.text}</p>
              <button
                onClick={() => {
                  setSource(best.title);
                  setStage(6);
                }}
              >
                Inspect citation · {best.title}
              </button>
            </>
          ) : (
            <p>No supporting passage. Try “failed inspection”.</p>
          ))}
        {stage === 6 && (
          <>
            {manual.map((item) => (
              <button
                key={item.title}
                onClick={() => setSource(item.title)}
                aria-pressed={source === item.title}
              >
                {item.title}
              </button>
            ))}
            <blockquote>
              V2 · p.4 · {source}
              <br />
              {manual.find((item) => item.title === source)?.text}
            </blockquote>
          </>
        )}
      </div>
      {stage < 5 && (
        <button onClick={() => setStage(stage + 1)}>
          Next · {stages[stage + 1]}
        </button>
      )}
    </>
  );
}

function Budget() {
  const [locked, setLocked] = useState(true);
  const [saving, setSaving] = useState(10000);
  const [shock, setShock] = useState(0);
  const [weight, setWeight] = useState(60);
  const plan = allocate(locked, saving, shock, weight);
  const money = (amount: number) => "₹" + amount.toLocaleString("en-IN");
  return (
    <>
      <h3>Budget agent</h3>
      <p>
        Fictional month · {money(monthlyIncome)} income. The controls simulate
        instructions. A local calculation checks feasibility and splits the
        balance.
      </p>
      <label>
        <input
          type="checkbox"
          checked={locked}
          onChange={(e) => setLocked(e.target.checked)}
        />{" "}
        Lock rent at ₹18,000 (otherwise model a ₹13,000 alternative)
      </label>
      <label>
        Savings goal · {money(saving)}
        <input
          type="range"
          min="0"
          max="35000"
          step="1000"
          value={saving}
          onChange={(e) => setSaving(Number(e.target.value))}
        />
      </label>
      <label>
        Unexpected expense · {money(shock)}
        <input
          type="range"
          min="0"
          max="20000"
          step="1000"
          value={shock}
          onChange={(e) => setShock(Number(e.target.value))}
        />
      </label>
      <label>
        Food priority · {weight}% of flexible spending
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
        />
      </label>
      <div className={css.readout} aria-live="polite">
        <b>Constraints</b> · Reserve{" "}
        {money((locked ? 18000 : 13000) + saving + shock)} first.
        {plan.food === undefined ? (
          <p>
            Validation failed. Reduce commitments by {money(plan.shortfall)} to
            balance the month.
          </p>
        ) : (
          <>
            <p>Valid · nearest whole-rupee split for your priorities</p>
            {Object.entries(plan)
              .filter(([key]) => key !== "shortfall")
              .map(([key, value]) => (
                <div className={css.line} key={key}>
                  <span>{key}</span>
                  <meter max={monthlyIncome} value={value} aria-label={key} />
                  {money(value)}
                </div>
              ))}
            <p>
              Review the proposal by changing one constraint. No transactions
              take place.
            </p>
          </>
        )}
      </div>
    </>
  );
}

function Assistant() {
  const [granted, setGranted] = useState(false);
  const [log, setLog] = useState<ReturnType<typeof assistantReply>[]>([]);
  return (
    <>
      <h3>Two users, one assistant</h3>
      <p>Fictional question · When is the trial launch, and what’s pending?</p>
      <p>
        Both sessions can read the schedule. Asha can also read engineering
        records. The data owner controls Dev’s access.
      </p>
      <label>
        <input
          type="checkbox"
          checked={granted}
          onChange={(e) => setGranted(e.target.checked)}
        />{" "}
        Allow Dev to read the engineering log
      </label>
      <div className={css.choices}>
        {(["Asha", "Dev"] as const).map((user) => (
          <button
            key={user}
            onClick={() =>
              setLog((previous) =>
                [assistantReply(user, granted), ...previous].slice(0, 6),
              )
            }
          >
            Ask as {user}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {log[0] && (
          <p className={css.readout}>
            {log[0].user} · {log[0].answer}
          </p>
        )}
      </div>
      <b>Audit trail · last six requests, newest first</b>
      <ol>
        {log.map(({ user, sources }, index) => (
          <li key={index}>
            {user} · {sources}
          </li>
        ))}
      </ol>
      <p>
        Change the permission and ask again. Each request checks access before
        retrieval. Reusing an answer across sessions could leak another user’s
        evidence. This browser simulation illustrates the decision only.
      </p>
    </>
  );
}

function Graph() {
  const nodes = [
    [
      "Orchid Ltd",
      "Supply agreement §4",
      "Orchid Ltd supplies packaging to Cove. Annex A specifies the material.",
    ],
    [
      "Cove",
      "Addendum §2",
      "Cove must request a materials report from Orchid Ltd.",
    ],
    [
      "Annex A",
      "Materials schedule §1",
      "The report must include the recycled share of the packaging.",
    ],
  ];
  const [index, setIndex] = useState(0);
  return (
    <>
      <h3>Follow a contract</h3>
      <p>
        Fictional documents · Select a connected entity to trace a reporting
        requirement.
      </p>
      <div className={css.choices}>
        {nodes.map(([name], i) => (
          <button
            key={name}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className={css.readout}>
        {nodes[index][1]}
        <br />
        {nodes[index][2]}
      </p>
      <p>
        Orchid supplies Cove → Cove requests a report → Annex A defines what it
        contains.
      </p>
    </>
  );
}

function Blueprint() {
  const [focus, setFocus] = useState("Coding");
  return (
    <>
      <h3>Design an assessment</h3>
      <label>
        Illustrative skill target
        <select value={focus} onChange={(e) => setFocus(e.target.value)}>
          <option>Coding</option>
          <option>Data science</option>
        </select>
      </label>
      <p aria-live="polite">
        {focus === "Coding"
          ? "Ask for a parser. Report correctness on ordinary, empty and malformed inputs separately."
          : "Ask for a model comparison. Report the choice of split, metric and error analysis separately."}
      </p>
    </>
  );
}

export function CareerDemo({ id }: { id: string }) {
  const Exhibit = {
    mettl: Blueprint,
    volkswagen: Factory,
    library: Library,
    latent: Graph,
    snapwork: Budget,
    momentum: Assistant,
  }[id];
  return Exhibit ? (
    <section className={css.lab}>
      <Exhibit />
    </section>
  ) : null;
}
