export type Ledger = { step: number; a: number; b: number; message: string };
export const initialLedger: Ledger = {
  step: 0,
  a: 0,
  b: 0,
  message: "Two packs failed inspection and three are already held.",
};
export function available({ a, b }: Ledger) {
  return 10 - 2 - 3 - a - b;
}

export function advance(state: Ledger, a: number, b: number): Ledger {
  if (state.step >= 4) return state;
  const step = state.step + 1;
  if (step === 3) {
    return {
      ...state,
      step,
      a: 0,
      message: state.a
        ? `A’s hold expired. Released ${state.a}.`
        : "A had no hold to release.",
    };
  }
  if (step === 4 && state.b) {
    return {
      ...state,
      step,
      message:
        "B already has a hold. Retrying the same request creates no extra reservation.",
    };
  }
  const buyer = step === 1 ? "A" : "B";
  const count = buyer === "A" ? a : b;
  if (!Number.isInteger(count) || count < 1 || count > available(state)) {
    return {
      ...state,
      step,
      message: `${buyer} requested ${count}. Rejected in full to avoid overselling. No stock changed hands.`,
    };
  }
  return {
    ...state,
    step,
    [buyer.toLowerCase()]: count,
    message: `${buyer} reserved ${count}.`,
  };
}

export const passages = [
  "Hybrid retrieval combines term search and vector similarity.",
  "A citation connects each answer to a source document.",
  "Reranking uses query overlap to reorder the retrieved passages.",
  "A grounded answer needs evidence from a relevant passage.",
];
const tokenize = (s: string): string[] =>
  s.toLowerCase().match(/[a-z0-9_]+/g) ?? [];
const docs = passages.map(tokenize);
const average = docs.reduce((sum, doc) => sum + doc.length, 0) / docs.length;

function bm25(terms: string[], doc: string[]) {
  return terms.reduce((score, term) => {
    const df = docs.filter((d) => d.includes(term)).length;
    const tf = doc.filter((t) => t === term).length;
    const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
    return (
      score +
      (idf * tf * 2.5) / (tf + 1.5 * (0.25 + (0.75 * doc.length) / average))
    );
  }, 0);
}

// Local illustration of signed feature hashing, using a small rolling hash.
function vector(terms: string[]) {
  const bins = Array<number>(64).fill(0);
  for (const term of terms) {
    let hash = 0;
    for (const char of term) hash = Math.imul(hash, 31) + char.charCodeAt(0);
    bins[hash & 63] += (hash & 64 ? -1 : 1) * (1 + term.length / 12);
  }
  const norm = Math.hypot(...bins) || 1;
  return bins.map((x) => x / norm);
}

function sorted(scores: number[]) {
  return scores
    .map((score, id) => ({ score, id }))
    .sort((a, b) => b.score - a.score);
}

export function retrieve(query: string) {
  const terms = tokenize(query);
  const q = vector(terms);
  const unique = [...new Set(terms)];
  const lexical = sorted(docs.map((d) => bm25(terms, d)));
  const hashed = sorted(
    docs.map((d) =>
      Math.max(
        0,
        vector(d).reduce((sum, v, i) => sum + v * q[i], 0),
      ),
    ),
  );
  const reciprocal = docs.map((_, id) =>
    [lexical, hashed].reduce(
      (sum, list) => sum + 1 / (61 + list.findIndex((item) => item.id === id)),
      0,
    ),
  );
  const fused = reciprocal.map((score) => score / Math.max(...reciprocal));
  const reranked = docs.map((doc, id) => {
    const overlap =
      unique.filter((t) => doc.includes(t)).length / Math.max(1, unique.length);
    const bonus = /faithfulness|rerank|hybrid|confidence|ground/i.test(
      passages[id],
    )
      ? 0.22
      : 0;
    return Math.min(1, fused[id] * 0.46 + overlap * 0.42 + bonus);
  });
  return {
    BM25: lexical,
    "Signed hash": hashed,
    "Hybrid RRF": sorted(fused),
    "Overlap rerank": sorted(reranked),
  };
}

const openings = [
  { id: "AD42", team: "Platform", sql: true, pytorch: false },
  { id: "PK81", team: "Research", sql: false, pytorch: true },
];

export function matchOpenings(merged: boolean, preference: "SQL" | "PyTorch") {
  const options = merged
    ? [{ id: "AD42 + PK81", team: "Unresolved", sql: true, pytorch: true }]
    : openings;
  return options
    .map((opening) => {
      const matched = preference === "SQL" ? opening.sql : opening.pytorch;
      return {
        ...opening,
        skills: matched ? "Python + " + preference : "Python",
        score: 60 + (matched ? 40 : 0),
      };
    })
    .sort((a, b) => b.score - a.score);
}

export const transactions = [
  { ref: "U04", raw: "UPI/CHAI", category: "Tea", cost: 80 },
  { ref: "U05", raw: "UPI/CHAI", category: "Tea", cost: 80 },
  { ref: "U06", raw: "UPI/BOOKS", category: "Books", cost: 380 },
  { ref: "R06", raw: "BOOKS REFUND", category: "Books", cost: -100 },
  { ref: "T07", raw: "SELF TRANSFER", category: "Transfer", cost: 500 },
];
export function reconcile(imports: number, separate: boolean) {
  const rows = Array.from({ length: imports }, () => transactions).flat();
  const unique = new Map(rows.map((row) => [row.ref, row]));
  const kept = [...unique.values()].filter(
    (row) => separate || row.ref !== "U05",
  );
  const books = kept
    .filter((t) => t.category === "Books")
    .reduce((n, t) => n + t.cost, 0);
  const tea = kept
    .filter((t) => t.category === "Tea")
    .reduce((n, t) => n + t.cost, 0);
  return {
    tea,
    books,
    total: tea + books,
    duplicates: rows.length - unique.size,
  };
}
