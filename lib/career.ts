// Source records stay private. Only link a separately approved public CV here.
export const careerEvidence = {
  chronology:
    "Career dates, titles and technical responsibilities checked against the academic master CV, pp. 1–2.",
  corroborated:
    "CV p. 1 confirms degree, coursework and NU 402. Page 2 confirms AI Shots, Tech Bytes, TEDx, the five Volkswagen awards and team win at Nano EPL.",
  pending:
    "Public portfolio CV file and publication approval. Personal reflections follow the owner’s brief.",
  verifiedOn: "2026-12-28",
  cvUrl: "/Mrityunjay-Sahoo-CV.pdf",
};

export const education = {
  institution: "NIIT University",
  period: "2019–2023",
  place: "Neemrana, Rajasthan, India",
  degree:
    "Bachelor of Technology in Computer Science and Engineering (Artificial Intelligence)",
  coursework: [
    "Data Structures",
    "Design & Analysis of Algorithms",
    "Probability and Random Process",
    "Machine Learning",
    "Neural Networks and Deep Learning",
    "Digital Image Processing",
  ],
};

export const roles = [
  {
    id: "momentum",
    company: "Momentum Services Private Limited",
    title: "Machine Learning Engineer",
    dates: "15 October 2026 – present",
    place: "Navi Mumbai, India · South African team",
    intro:
      "I built and deployed a multi-user assistant prototype on Databricks Apps with the Claude SDK, Unity AI Gateway, single sign-on and isolated sessions.",
    story:
      "I chose Momentum because the role offered greater responsibility and more hands-on experience in data engineering. It was an important next step towards understanding the entire lifecycle of the data behind an AI system. Working from India with a South African team, I connected desktop and command-line clients to the assistant through WebSockets. That raises a question I keep coming back to. If a person’s access changes mid-conversation, what should the assistant still be able to see?",
    detail:
      "I prototyped model access provisioning with Python, Lakeflow, SCIM and Unity Catalog permissions, including allowlist checks and audit logging. A model grant by itself says nothing about which records a session can retrieve.",
    demo: "Two users, one assistant",
  },
  {
    id: "snapwork",
    company: "SnapWork Technologies Pvt. Ltd.",
    title: "Senior Python Developer",
    dates: "16 February – 30 September 2026",
    place: "Mumbai, India · AI/ML",
    intro:
      "I worked on financial agents and Spend Analyzer, translating preferences about spending and saving into constraints a solver could evaluate and a person could review.",
    story:
      "A request to save more looks simple until rent is fixed and a new expense appears. I worked on agent orchestration for financial workflows, including portfolio rebalancing and spend analysis. With LangGraph, CrewAI and OpenAI, I explored how an agent should select tools, remember context and return structured outputs. A useful guardrail is to check feasibility before drafting a recommendation. If two priorities conflict, I want the person who set them to see what needs to change.",
    detail:
      "I built financial agents with FastAPI and LangGraph, using pgvector for retrieval and Redis for memory. I validated structured outputs, traced tool calls and added CI/CD checks. I used CrewAI and OpenAI for rebalancing and what-if simulations, and Optuna and CVXPY for Spend Analyzer. The local example uses a smaller, deterministic allocation rule so every rupee can be traced.",
    demo: "The budget agent",
  },
  {
    id: "latent",
    company: "Latent Bridge Pvt. Ltd.",
    title: "Software Developer Engineer",
    dates: "15 December 2025 – 13 February 2026",
    place: "Pune, India · AI/ML",
    intro:
      "I built and evaluated legal-document Graph-RAG using contextual chunking, embeddings and entity relationships. I automated sustainability data collection with Microsoft Semantic Kernel.",
    story:
      "One contract might name a supplier and another document might change its obligations. I worked on contextual chunking and entity-aware retrieval for legal documents. A graph offers a way to follow a reference across files, but a connection alone can’t tell a reader which clause applies. Evaluating the retrieved evidence means going back to the text and checking that the relationship is supported. I also used Semantic Kernel to help collect environmental, social and governance data.",
    detail:
      "A useful retrieval trace preserves the source of each relationship. Two companies with similar names can otherwise be merged into one entity, sending the search down the wrong path.",
    demo: "Follow a contract",
  },
  {
    id: "volkswagen",
    company: "Volkswagen Group Digital Solutions (India)",
    title: "Software Engineer",
    dates: "16 August 2023 – 12 December 2025",
    place: "Pune, India",
    intro:
      "I built two production RAG applications. Azure-native Maintenance Copilot served Audi’s Neckarsulm plant in Germany. Multimodal Digital Library helped American clients search regulatory documents.",
    story:
      "My professional journey at Volkswagen began in Pune with colleagues at Audi’s Neckarsulm plant in Germany. I worked on Maintenance Copilot, an Azure-native application that helped engineers search maintenance documentation, technical manuals and SAP history. I learnt how much it matters to show an engineer the evidence behind an answer. Later, working with American clients on Digital Library, I applied that lesson to multimodal retrieval across regulatory documents. If an answer looked wrong, I wanted to know where the error began.",
    detail:
      "I used Microsoft Azure AI services to retrieve evidence from SAP maintenance histories and technical manuals. Retrieval brought relevant records into context for a source-grounded response. An earlier incident can be useful evidence without establishing the cause of a new one.",
    demo: "Maintenance Copilot",
  },
  {
    id: "mettl",
    company: "Mercer Mettl",
    title: "Intern – Technical Consulting",
    dates: "2 January – 30 June 2023",
    place: "Gurugram, India",
    intro:
      "I translated client requirements into coding and data-science assessments, deciding what each task should measure and how the result should appear in a report.",
    story:
      "My industry practice at Mercer Mettl started with listening to clients describe what they wanted to assess. I helped design assessment blueprints, select coding and data-science tasks, configure reports and analyse feedback. I learned to ask how a reviewer would interpret a score. A candidate might understand a method yet miss an edge case in the implementation. The assessment and its report need enough detail for a reviewer to understand the difference.",
    detail:
      "A blueprint links the skill being assessed to a task, expected evidence and reporting criteria. Feedback helps identify tasks whose scores don’t answer the client’s original question.",
    demo: "Design an assessment",
  },
] as const;

export const expertise = [
  [
    "Agentic AI",
    "LangGraph, CrewAI, memory, routing, structured outputs and guardrails",
    "/experience#snapwork",
    "Practice · SnapWork",
  ],
  [
    "Information retrieval",
    "LLMs, OCR, Azure AI Search, hybrid retrieval, reranking and citation grounding",
    "/experience#volkswagen",
    "Practice · Volkswagen",
  ],
  [
    "Machine learning",
    "Model evaluation, classification and selective prediction",
    "/research/humanoid-perception",
    "Independent study · perception",
  ],
  [
    "Data engineering",
    "Lakeflow, Unity Catalog, permission checks and data pipelines",
    "/experience#momentum",
    "Practice · Momentum",
  ],
  [
    "Software engineering",
    "Python, FastAPI, PostgreSQL, Redis and optimisation with CVXPY and Optuna",
    "/experience#snapwork",
    "Practice · SnapWork",
  ],
  [
    "Cloud & AI infrastructure",
    "Databricks Apps, WebSockets, identity, model gateways and audit logging",
    "/experience#momentum",
    "Practice · Momentum",
  ],
] as const;

export const workLinks = [
  ["FruitLocal", "/projects/fruitlocal"],
  ["RAG Battle Arena", "/projects/rag-battle-arena"],
  ["Trailhead · Job Search Engine", "/projects/job-search-engine"],
  ["RupeeLens", "/projects/rupeelens"],
] as const;

export const studyLinks = [
  ["AI assistance and unaided learning", "/research/productivity-learning"],
  ["Humanoid perception", "/research/humanoid-perception"],
  ["Quick commerce and neighbourhood retail", "/research/quick-commerce"],
] as const;
