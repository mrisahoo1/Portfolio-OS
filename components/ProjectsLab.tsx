"use client";

import { useState } from "react";
import {
  advance,
  available,
  initialLedger,
  matchOpenings,
  passages,
  reconcile,
  retrieve,
  transactions,
} from "@/lib/projectDemos";
import styles from "@/app/projects/lab.module.css";

function Market({ free }: { free: number }) {
  return (
    <div className={styles.market} aria-hidden="true">
      <div className={styles.route} />
      <div className={styles.stall}>
        <div className={styles.awning} />
        <div className={styles.seller} />
        <div className={styles.shelf}>
          {Array.from({ length: 10 }, (_, i) => (
            <i
              key={i}
              data-status={i < free ? "free" : i < 8 ? "held" : "failed"}
            />
          ))}
        </div>
      </div>
      <div className={styles.customer} />
      <div className={styles.customer} />
    </div>
  );
}

function Stock() {
  const [state, setState] = useState(initialLedger);
  const [a, setA] = useState(4);
  const [b, setB] = useState(2);
  const free = available(state);
  const labels = [
    `A requests ${a}`,
    `B requests ${b}`,
    "Expire A’s hold",
    `B retries for ${b}`,
  ];
  return (
    <>
      <h2>At the fruit stall</h2>
      <div className={styles.split}>
        <Market free={free} />
        <div>
          <p>10 on hand · 2 excluded · {8 - free} reserved</p>
          <div role="status">
            <strong key={free} className={styles.number}>
              {free} available
            </strong>
            <p>{state.message}</p>
          </div>
          <label>
            Shopper A · {a} packs
            <input
              type="range"
              min="1"
              max="8"
              value={a}
              disabled={state.step > 0}
              onChange={(e) => setA(+e.target.value)}
            />
          </label>
          <label>
            Shopper B · {b} packs
            <input
              type="range"
              min="1"
              max="8"
              value={b}
              disabled={state.step > 1}
              onChange={(e) => setB(+e.target.value)}
            />
          </label>
          <div className="actions">
            {state.step < 4 && (
              <button
                type="button"
                onClick={() => setState(advance(state, a, b))}
              >
                {labels[state.step]}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setA(4);
                setB(2);
                setState(initialLedger);
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
      <details>
        <summary>What happens to each lot?</summary>
        <p>
          At inspection I separate damaged packs from saleable ones. I’d
          allocate the eligible lot nearest its expiry first and keep the lot ID
          through packing. If an inspector later flags that lot, the ID would
          identify which orders to recall. A full recall workflow is still a
          design goal.
        </p>
      </details>
    </>
  );
}

function Arena() {
  const [query, setQuery] = useState("grounded answer evidence");
  const rankings = retrieve(query);
  return (
    <>
      <h2>Retrieval comparison</h2>
      <label>
        Query
        <input
          type="text"
          maxLength={160}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="actions">
        {[
          "grounded answer evidence",
          "source for a response",
          "vector similarity",
        ].map((text) => (
          <button type="button" key={text} onClick={() => setQuery(text)}>
            {text}
          </button>
        ))}
      </div>
      {rankings.BM25[0].score === 0 ? (
        <p role="status">
          No matching terms. Try a word from one of the sample passages.
        </p>
      ) : (
        <div className={styles.rankings}>
          {Object.entries(rankings).map(([name, rows]) => (
            <section key={name}>
              <h3>{name}</h3>
              {rows.map(({ score, id }) => (
                <details key={id}>
                  <summary>
                    P{id + 1} · {score.toFixed(3)}
                  </summary>
                  <p>{passages[id]}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
      )}
      <ol>
        {passages.map((p, i) => (
          <li key={p}>
            <strong>P{i + 1}</strong> · {p}
          </li>
        ))}
      </ol>
      <p>
        Scores use these four passages and a simplified rolling hash. Compare
        order within each method. BM25 weights rare terms, while reciprocal rank
        fusion combines positions. The two scores use different scales.
      </p>
    </>
  );
}

function Vacancies() {
  const [merged, setMerged] = useState<boolean>();
  const [skill, setSkill] = useState<"SQL" | "PyTorch">("SQL");
  const [draft, setDraft] = useState(false);
  return (
    <>
      <h2>One opening or two?</h2>
      <div className={styles.split}>
        <p>
          <strong>Adzuna · AD42</strong>
          <br />
          ML Engineer / Paper Kite / Bengaluru
          <br />
          Python, SQL · Platform team
        </p>
        <p>
          <strong>Employer feed · PK81</strong>
          <br />
          Machine Learning Engineer / Paper Kite Pvt Ltd / Bangalore
          <br />
          Python, PyTorch · Research team
        </p>
      </div>
      <p className={styles.flow}>
        Source adapters → Normalise names → Compare team and role → Score fit
      </p>
      <p>
        Both map to “Machine Learning Engineer, Paper Kite, Bengaluru”. Would
        you merge them?
      </p>
      <div className="actions">
        <button
          type="button"
          aria-pressed={merged === true}
          onClick={() => setMerged(true)}
        >
          Merge
        </button>
        <button
          type="button"
          aria-pressed={merged === false}
          onClick={() => setMerged(false)}
        >
          Keep separate
        </button>
      </div>
      {merged !== undefined && (
        <>
          <p role="status">
            {merged
              ? "One record · AD42 + PK81. Combining both sources hides a team difference. Check with the employer."
              : "Two records. Different teams suggest distinct roles. Keep both source IDs until you can verify them."}
          </p>
          <p>Python earns 60 points. Choose a second skill worth 40.</p>
          <div className="actions">
            {(["SQL", "PyTorch"] as const).map((option) => (
              <button
                type="button"
                key={option}
                aria-pressed={skill === option}
                onClick={() => setSkill(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <div role="status">
            {matchOpenings(merged, skill).map(({ id, team, skills, score }) => (
              <p key={id}>
                {id} · {team} · {skills} · {score}/100
                <progress
                  aria-label={id + " profile match"}
                  value={score}
                  max={100}
                />
              </p>
            ))}
          </div>
          <button
            type="button"
            aria-expanded={draft}
            onClick={() => setDraft(!draft)}
          >
            Preview outreach template
          </button>
          {draft && (
            <p>
              “I work with Python and {skill}. Could you confirm whether your
              platform and research openings have separate application
              processes?”
            </p>
          )}
        </>
      )}
    </>
  );
}

function Reconciliation() {
  const [imports, setImports] = useState(1);
  const [separate, setSeparate] = useState(true);
  const { tea, books, total, duplicates } = reconcile(imports, separate);
  return (
    <>
      <h2>Reconcile a fictional statement</h2>
      <div className={styles.split}>
        <div>
          {transactions.map(({ ref, raw, cost, category }) => (
            <p key={ref}>
              <strong>{ref}</strong> · {raw} → {category} ·{" "}
              {cost < 0 ? "−" : ""}₹{Math.abs(cost)}
            </p>
          ))}
          <button
            type="button"
            disabled={imports === 2}
            onClick={() => setImports(2)}
          >
            Import statement again
          </button>
        </div>
        <div>
          <div role="status">
            <strong className={styles.number}>₹{total} spent</strong>
            <p>
              {imports} import{imports > 1 && "s"} · {duplicates} duplicate rows
              skipped by reference
            </p>
            <p>
              Tea · ₹{tea}{" "}
              <progress
                aria-label="Tea share of net spend"
                value={tea}
                max={total}
              />
            </p>
            <p>
              Books after refund · ₹{books}{" "}
              <progress
                aria-label="Books share of net spend"
                value={books}
                max={total}
              />
            </p>
          </div>
          <label>
            <input
              type="checkbox"
              checked={separate}
              onChange={(e) => setSeparate(e.target.checked)}
            />{" "}
            Count U05 as a separate tea purchase
          </label>
          {!separate && (
            <p>
              U05 has a different reference. Excluding it understates spend by
              ₹80.
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              setImports(1);
              setSeparate(true);
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default function ProjectsLab({ slug }: { slug: string }) {
  return (
    <section className={`demo ${styles.lab}`}>
      <p className="eyebrow">Interactive example · Synthetic data</p>
      {slug === "fruitlocal" && <Stock />}
      {slug === "rag-battle-arena" && <Arena />}
      {slug === "job-search-engine" && <Vacancies />}
      {slug === "rupeelens" && <Reconciliation />}
    </section>
  );
}
