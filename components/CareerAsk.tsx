"use client";

import { useState } from "react";
import Link from "next/link";
import {
  portfolioKnowledge,
  fallbackResponse,
} from "@/data/portfolioKnowledge";
import css from "./Career.module.css";

export function CareerAsk() {
  const [query, setQuery] = useState("");
  const terms =
    query
      .toLowerCase()
      .match(/[a-z0-9]+/g)
      ?.filter(
        (term) =>
          (term.length >= 3 || term === "ai") &&
          ![
            "the",
            "what",
            "did",
            "how",
            "his",
            "has",
            "was",
            "does",
            "are",
            "mrityunjay",
            "sahoo",
            "for",
            "with",
            "and",
            "can",
            "about",
            "tell",
            "you",
            "why",
            "who",
          ].includes(term),
      ) ?? [];
  const answers = portfolioKnowledge
    .map((entry) => {
      const words = new Set(
        (entry.prompt + " " + entry.response).toLowerCase().match(/[a-z0-9]+/g),
      );
      return {
        ...entry,
        score: terms.filter((term) => words.has(term)).length,
      };
    })
    .filter((entry) => !query.trim() || entry.score)
    .sort((a, b) => b.score - a.score);

  return (
    <aside className={css.ask} id="ask">
      <h2>Ask Mrityunjay</h2>
      <p>
        Search curated answers from the public portfolio. This offline guide
        runs in your browser. To reach Mrityunjay directly,{" "}
        <Link href="/contact">contact him here</Link>.
      </p>
      <label>
        Search questions and answers
        <input
          type="search"
          placeholder="Try Volkswagen or MathDial"
          maxLength={120}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <p role="status">
        {answers.length
          ? answers.length + (answers.length === 1 ? " match" : " matches")
          : fallbackResponse}
      </p>
      {answers.map((item) => (
        <details key={item.prompt}>
          <summary>{item.prompt}</summary>
          <p>{item.response}</p>
          <div className={css.links}>
            <Link href={item.source}>
              View source ·{" "}
              {item.source.split(/[#/]/).pop()?.replaceAll("-", " ")} →
            </Link>
          </div>
        </details>
      ))}
    </aside>
  );
}
