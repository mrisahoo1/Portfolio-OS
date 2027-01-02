export type EngineeringProject = {
  slug: string;
  title: string;
  repo: string;
  field: string;
  question: string;
  architecture: string;
  test: string;
  next: string;
  related: [string, string];
  live?: string;
  demoHint?: string;
  image: string;
};

// README, repository tree and deployment checks, 28 December 2026.
export const projects: EngineeringProject[] = [
  {
    slug: "fruitlocal",
    image: "fruitlocal.webp",
    title: "FruitLocal",
    repo: "FruitLocal",
    field: "Geospatial systems",
    question:
      "What can a fruit seller promise when two customers want the last few packs?",
    architecture:
      "I built a neighbourhood marketplace for whole fruit. Next.js and Expo clients share a Python and FastAPI service. PostgreSQL keeps orders and reservations together, while PostGIS narrows the search to nearby sellers. Distance is only the first filter. A shop also needs stock that has passed inspection and remains available when a customer checks out. I reserve the earliest eligible expiry first. Lot tracking supports targeted recalls and simulated refunds.",
    test: "I separate physical stock from sellable stock. A reservation must check availability and claim the packs in one transaction. Try the same request before and after a hold expires. A partial reservation would leave the second shopper with an order they never agreed to.",
    next: "My next test would race two buyers for a single eligible pack. Only one hold should succeed. Retrying a confirmation must leave stock unchanged. Fulfilment and reliability scores are neutral placeholders. Payments, settlements and refunds use simulated providers. The test environment supplies no evidence of merchant income or commercial demand.",
    related: [
      "quick-commerce",
      "How I would study neighbourhood retail independently",
    ],
  },
  {
    slug: "rag-battle-arena",
    title: "RAG Battle Arena",
    repo: "RAG-Battle-Arena",
    field: "Information retrieval",
    question: "Which passage survives when I rephrase a question?",
    architecture:
      "I built RAG Battle Arena to compare vector, hybrid, reranked and agentic retrieval on the same question. Retrieval Lab shows which passages reach the final context and how their ranks change. The JSON export includes the retrieved text. The Python backend splits documents into passages, searches by term frequency and signed hash vectors, then combines ranks with reciprocal rank fusion. A heuristic uses term overlap and topic cues to reorder the results.",
    test: "Compare the same query across all four columns, then paraphrase it. Hash collisions can push unrelated passages up the list. These vectors encode tokens without a neural model. The reranker uses hand-written rules in place of a trained cross-encoder.",
    next: "I’d compare learned embeddings and neural reranking on a held-out set, recording Recall@K, mean reciprocal rank, citation correctness and latency. Unsupported questions need their own test for abstention.",
    related: [
      "productivity-learning",
      "Why the choice of test questions matters",
    ],
    live: "https://rag-battle-arena.vercel.app/",
    image: "compare.webp",
    demoHint:
      "Run a sample question, then open Retrieval Lab to compare passage rankings. Scores are heuristic. Timing, token usage and costs are simulated.",
  },
  {
    slug: "job-search-engine",
    title: "Trailhead · Job Search Engine",
    repo: "Job-Search-Engine-powered-by-Adzuna-and-OpenAI",
    field: "Data engineering",
    question:
      "How many distinct jobs are hiding behind a page of near-identical listings?",
    architecture:
      "I built Trailhead in React and Vite. Python adapters bring job feeds into a shared format so I can spot repeated listings before ranking roles against a résumé. The workspace shows matching skills, location and seniority alongside gaps. Applicants can save a role and review a tailored résumé or outreach draft.",
    test: "A repeated job title can describe multiple teams. I keep the original source alongside the normalised record so I can inspect conflicting requirements before merging listings.",
    next: "Provider coverage and incomplete descriptions limit the ranking. I’d label difficult pairs by hand and measure false merges separately from missed duplicates.",
    related: [
      "humanoid-perception",
      "When ambiguous evidence calls for clarification",
    ],
    live: "https://job-search-curation-agent.vercel.app/",
    image: "job.webp",
    demoHint:
      "Choose “Try a sample search” to compare a sample résumé with a role, inspect the match and review potential gaps.",
  },
  {
    slug: "rupeelens",
    image: "rupeelens.webp",
    title: "RupeeLens",
    repo: "rupeelens",
    live: "https://rupee-lens-alpha.vercel.app/",
    demoHint:
      "Check “Include sample data”, continue as a guest and choose June 2026 to explore 24 fictional transactions. Use fictional data only.",
    field: "Financial data",
    question: "If I move money between accounts, did I actually spend it?",
    architecture:
      "RupeeLens started with Indian bank, card and UPI statements. My FastAPI service normalises merchants and flags transfers and card payments. The React dashboard now supports India, Australia, the US and all EU member states. Each country has its own ledger, rules and budgets. I added local currency formatting, tax estimates, a moving checklist and a breakdown of transfer fees and exchange-rate margins.",
    test: "Import the same statement twice, then compare two purchases with identical amounts. The transaction reference gives the reviewer evidence that each purchase happened separately. A refund offsets spending, while a transfer moves money between accounts. In guest mode, switch from India to Germany and back. The Indian samples stay in India. Even two countries using euros keep separate budgets.",
    next: "The project uses imports and manual entries. There is no live bank connection. Tax calculations and exchange rates are estimates. I’d test corrections on ambiguous references and partial refunds before automating more decisions.",
    related: [
      "productivity-learning",
      "How a change of counting unit changes the result",
    ],
  },
];
export const repoUrl = (project: EngineeringProject) =>
  "https://github.com/mrisahoo1/" + project.repo;
