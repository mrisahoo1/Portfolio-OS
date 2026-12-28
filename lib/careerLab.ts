export const monthlyIncome = 50000;

export function allocate(
  rentLocked: boolean,
  savings: number,
  shock: number,
  foodWeight: number,
) {
  const rent = rentLocked ? 18000 : 13000;
  const remaining = monthlyIncome - rent - shock - savings;
  if (remaining < 0) return { shortfall: -remaining } as const;
  // Nearest integer allocation to the preferred split, with no lost rounding remainder.
  const food = Math.round((remaining * foodWeight) / 100);
  return {
    shortfall: 0,
    rent,
    savings,
    shock,
    food,
    travel: remaining - food,
  } as const;
}

export function assistantReply(user: "Asha" | "Dev", grant: boolean) {
  const allowed = user === "Asha" || grant;
  return {
    user,
    sources: allowed ? "Schedule + engineering log" : "Schedule only",
    answer: allowed
      ? "Trial launch is Friday. The engineering log flags a pending load test."
      : "Trial launch is Friday. Your available records contain no test details.",
  };
}

export const manual = [
  {
    title: "§1 · Delivery",
    text: "A carrier must label each crate before dispatch.",
    concepts: ["shipment", "shipping", "package"],
  },
  {
    title: "§2 · Retention",
    text: "The operator must retain inspection logs for six months.",
    concepts: ["keep", "records", "duration"],
  },
  {
    title: "§3 · Reporting",
    text: "The supervisor must report a failed inspection within two days.",
    concepts: ["failure", "deadline", "notify"],
  },
];

export function rankManual(query: string) {
  const terms = new Set(query.toLowerCase().match(/[a-z]+/g));
  return manual
    .map((section) => {
      const lexical = section.text
        .toLowerCase()
        .split(/\W+/)
        .filter(
          (word) =>
            word.length > 3 &&
            !["must", "each", "before", "within"].includes(word) &&
            terms.has(word),
        ).length;
      const synonyms = section.concepts.filter((word) =>
        terms.has(word),
      ).length;
      return { ...section, lexical, synonyms, score: lexical + 2 * synonyms };
    })
    .sort((a, b) => b.score - a.score);
}
