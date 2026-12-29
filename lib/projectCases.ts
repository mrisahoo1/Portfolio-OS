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
      "I wanted to see where a retrieval pipeline loses useful evidence. The Python backend splits documents into passages, searches by term frequency and signed hash vectors, then combines ranks with reciprocal rank fusion. A heuristic uses term overlap and topic cues to reorder the results.",
    test: "Compare the same query across all four columns, then paraphrase it. Hash collisions can push unrelated passages up the list. These vectors encode tokens without a neural model. The reranker uses hand-written rules in place of a trained cross-encoder.",
    next: "I’d compare learned embeddings and neural reranking on a held-out set, recording Recall@K, mean reciprocal rank, citation correctness and latency. Unsupported questions need their own test for abstention.",
    related: [
      "productivity-learning",
      "Why the choice of test questions matters",
    ],
    live: "https://rag-battle-arena.vercel.app/",
    image: "compare.webp",
  },
  {
    slug: "job-search-engine",
    title: "Job Search Engine",
    repo: "Job-Search-Engine-powered-by-Adzuna-and-OpenAI",
    field: "Data engineering",
    question:
      "How many distinct jobs are hiding behind a page of near-identical listings?",
    architecture:
      "I built a React and Vite workbench to organise a European job search. Python adapters turn Adzuna results and public feeds into a shared record. After deduplication the service compares skills, seniority, location and other preferences with a résumé. Optional OpenAI drafting starts after a person chooses a role.",
    test: "A repeated job title can describe multiple teams. I keep the original source alongside the normalised record so I can inspect conflicting requirements before merging listings.",
    next: "Provider coverage and incomplete descriptions limit the ranking. I’d label difficult pairs by hand and measure false merges separately from missed duplicates.",
    related: [
      "humanoid-perception",
      "When ambiguous evidence calls for clarification",
    ],
    live: "https://job-search-curation-agent.vercel.app/",
    image: "job.webp",
  },
  {
    slug: "rupeelens",
    image: "rupeelens.webp",
    title: "RupeeLens",
    repo: "rupeelens",
    field: "Financial data",
    question: "If I move money between accounts, did I actually spend it?",
    architecture:
      "I built RupeeLens to reconcile Indian bank, card, UPI and manual entries. A FastAPI service normalises merchant descriptions, flags transfers and card payments, and learns merchant rules from corrections. The React dashboard groups the remaining spend by category.",
    test: "Import the same statement twice, then compare two purchases with identical amounts. The transaction reference gives the reviewer evidence that each purchase happened separately. A refund offsets spending, while a transfer moves money between accounts.",
    next: "The project uses imports and manual entries. Live banking integration is unimplemented. I’d test corrections on ambiguous references and partial refunds before automating more decisions.",
    related: [
      "productivity-learning",
      "How a change of counting unit changes the result",
    ],
  },
];
export const repoUrl = (project: EngineeringProject) =>
  "https://github.com/mrisahoo1/" + project.repo;
