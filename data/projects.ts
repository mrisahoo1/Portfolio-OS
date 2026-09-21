export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Project = {
  title: string;
  domain: string;
  description: string;
  tech: string[];
  impact: string[];
  details?: string[];
  source?: "company" | "public";
  links?: ProjectLink[];
};

export const featuredProjects: Project[] = [
  {
    title: "Volkswagen Digital Library",
    domain: "Legal / Automotive / Enterprise Knowledge",
    source: "company",
    description:
      "Built a document-search assistant that helps teams find and interpret legal and regulatory information, including NHTSA and Transport Canada documents. Smart content discovery reduced search time by over 80%.",
    tech: ["RAG", "GPT", "Multimodal Retrieval", "Document Intelligence", "Azure / Microsoft Foundry", "Embeddings", "Enterprise Search"],
    impact: ["Reduced search time by over 80%", "Improved legal document discovery", "Enabled intelligent document interpretation"],
    details: [
      "Company-linked work; no public demo or private product walkthrough is included.",
      "Built for safe enterprise knowledge discovery across complex legal and regulatory content.",
      "Focused on grounded retrieval, document interpretation, and practical user workflows rather than generic chat.",
      "Public portfolio summary intentionally avoids client-sensitive architecture and private document details.",
    ],
  },
  {
    title: "AI Agents & Spend Analyzer",
    domain: "BFSI / Agentic AI / Optimization",
    source: "company",
    description:
      "Developing reusable AI workflows for banking and financial services. The Spend Analyzer combines AI agents with mathematical optimization to support budget decisions.",
    tech: ["LangGraph", "FastAPI", "Agentic AI", "pgvector", "Hindsight", "Optuna", "CVXPY", "BFSI", "Optimization", "AI Agents"],
    impact: [
      "Converts decisioning workflows into AI-powered agentic systems",
      "Supports reusable enterprise AI architecture",
      "Blends GenAI orchestration with mathematical optimization",
    ],
    details: [
      "Company-linked work; no public demo or private product walkthrough is included.",
      "Positions LLM orchestration around traceability, retrieval, memory, and decision support.",
      "Combines agent workflows with optimization logic where deterministic math is more appropriate than pure generation.",
      "Designed for enterprise patterns that can repeat across BFSI use cases.",
    ],
  },
  {
    title: "Sustainability Data Collection",
    domain: "ESG / Sustainability / Agentic Automation",
    source: "company",
    description:
      "Built a system that gathers sustainability information automatically using Azure Semantic Kernel. It reduced manual data collection effort by 20%.",
    tech: ["Azure Semantic Kernel", "Agentic Workflows", "ESG", "Sustainability Data", "Automation", "Python"],
    impact: ["Reduced manual data collection effort by 20%", "Automated sustainability-related information extraction", "Improved workflow orchestration"],
    details: [
      "Company-linked work; no public demo or private product walkthrough is included.",
      "Used agentic orchestration to streamline repetitive ESG data collection tasks.",
      "Focused on operational reliability and measurable manual-effort reduction.",
      "Kept domain data and proprietary workflow details out of public materials.",
    ],
  },
];

export const moreProjects: Project[] = [
  {
    title: "UK Law Firm Legal Retrieval Platform",
    domain: "Legal AI / Retrieval",
    source: "company",
    description: "Enhanced legal document platform through graph-based retrieval, improved retrieval pipelines, and agentic workflow integration, improving retrieval relevance by 15%.",
    tech: ["Graph Retrieval", "RAG", "Agentic Workflows", "Legal AI"],
    impact: ["15% retrieval relevance improvement"],
  },
  {
    title: "Maintenance Copilot",
    domain: "Industrial AI / Plant Operations",
    source: "company",
    description: "RAG chatbot using GPT, embeddings, Microsoft Foundry / Agent Workflows, SAP historical data, and maintenance manuals, improving operational efficiency at Audi Neckarsulm Plant by 10% through reduced query response times.",
    tech: ["GPT", "Embeddings", "Microsoft Foundry", "SAP Data", "RAG"],
    impact: ["10% operational efficiency improvement"],
  },
  {
    title: "AIPowerX / AI Shots / AI Champions",
    domain: "AI Enablement / Community",
    source: "company",
    description: "Organization-wide AI awareness and enablement initiatives at Volkswagen Group Technology Solutions. Mrityunjay solely led and started AI Shots, contributed to org-wide AI training, technical sessions, and AI growth. AI Shots was featured on Volkswagen LinkedIn.",
    tech: ["AI Training", "Community Building", "Technical Sessions", "Product Demos"],
    impact: ["98% AIPowerX adoption", "Volkswagen LinkedIn feature available"],
    links: [{ label: "Watch AI Shots feature", href: "https://www.linkedin.com/posts/vwgdigitalsolutionsindia_volkswagengrouptechnologysolutionsindia-technologyleadership-activity-7442251752776785920--mkW?utm_source=share&utm_medium=member_android&rcm=ACoAACzuGtsB7mESEDlsNfXAyqZa-_R0G0WXoJg", external: true }],
  },
  {
    title: "Mercer Mettl Assessment Platform",
    domain: "Assessment Technology",
    source: "company",
    description: "Contributed to technical skill assessments and backend development for assessment platform workflows.",
    tech: ["Backend Development", "Assessments", "Workflow Engineering"],
    impact: ["Supported scalable assessment workflows"],
  },
  {
    title: "Cook Your Own Look",
    domain: "GenAI / Computer Vision",
    source: "public",
    description: "GenAI avatar generation pipeline using RealVisXL, InSwapper, Buffalo_l, stable diffusion models, and computer vision.",
    tech: ["RealVisXL", "InSwapper", "Buffalo_l", "Stable Diffusion", "Computer Vision"],
    impact: ["Built experimental avatar generation pipeline"],
  },
  {
    title: "PTI-MFG",
    domain: "Manufacturing Tools",
    source: "public",
    description: "Modular Python/React application to create and generate 3D car part files, optimize backend workflows, and bundle executables for seamless deployment.",
    tech: ["Python", "React", "3D Files", "Executable Bundling"],
    impact: ["Improved backend workflows and deployment usability"],
  },
];

export const publicShowcaseProjects: Project[] = [
  {
    "title": "RAG Battle Arena",
    "domain": "AI answer comparison",
    "source": "public",
    "description": "Ask the same question using four different document-search approaches, then compare the answers, supporting evidence, speed, and estimated cost.",
    "tech": [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "Python",
      "RAG",
      "BM25",
      "Reranking"
    ],
    "impact": [
      "Compares vector, hybrid, reranked, and agentic retrieval",
      "Shows answer-quality metrics and the evidence retrieved",
      "Includes latency, token, and estimated-cost views"
    ],
    "links": [
      {
        "label": "Open app",
        "href": "https://rag-battle-arena.vercel.app/",
        "external": true
      },
      {
        "label": "View code",
        "href": "https://github.com/mrisahoo1/RAG-Battle-Arena",
        "external": true
      }
    ]
  },
  {
    "title": "Job Search Engine",
    "domain": "Job search & applications",
    "source": "public",
    "description": "Find roles that match your resume, understand why they fit, prepare tailored application drafts, and track your progress. Now includes broader public job discovery with Tavily and RemoteOK.",
    "tech": [
      "React",
      "Vite",
      "Python",
      "Adzuna",
      "OpenAI",
      "Tavily",
      "Vercel"
    ],
    "impact": [
      "Searches job feeds and public career pages; removes duplicate results",
      "Explains job fit and prepares resume and outreach drafts",
      "Keeps applications and messages under the user's control"
    ],
    "links": [
      {
        "label": "Open app",
        "href": "https://job-search-curation-agent.vercel.app",
        "external": true
      },
      {
        "label": "View code",
        "href": "https://github.com/mrisahoo1/Job-Search-Engine-powered-by-Adzuna-and-OpenAI",
        "external": true
      }
    ]
  },
  {
    "title": "DealSignal Radar",
    "domain": "Research prototype",
    "source": "public",
    "description": "Helps analysts decide which companies to research first by explaining signals and the evidence behind them. An offline prototype using fictional demo data, not real transaction forecasts.",
    "tech": [
      "Python",
      "Streamlit",
      "Pydantic",
      "Evidence scoring"
    ],
    "impact": [
      "Separates signal strength from evidence confidence",
      "Traces scores back to source evidence",
      "Demonstrates 14 fictional scenarios with transparent scoring rules"
    ],
    "links": [
      {
        "label": "View code",
        "href": "https://github.com/mrisahoo1/dealsignal-radar",
        "external": true
      }
    ]
  },
  {
    "title": "RupeeLens",
    "domain": "Personal finance",
    "source": "public",
    "description": "Brings card, UPI, bank, and manually entered spending into one dashboard. Separates purchases from transfers and learns merchant categories from your corrections.",
    "tech": [
      "React",
      "Vite",
      "FastAPI",
      "Python",
      "PostgreSQL"
    ],
    "impact": [
      "Normalizes spending from multiple sources",
      "Excludes transfers and card payments from spending totals",
      "Keeps demo data separate from the main account"
    ],
    "links": [
      {
        "label": "View code",
        "href": "https://github.com/mrisahoo1/rupeelens",
        "external": true
      }
    ]
  },
  {
    "title": "BBPS Alumni Portal",
    "domain": "Community platform",
    "source": "public",
    "description": "A place for Bal Bharati Public School, Navi Mumbai alumni to reconnect, discover events, find mentors, and share career opportunities. Email sign-in is required for community features.",
    "tech": [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Email authentication"
    ],
    "impact": [
      "Alumni directory, groups, events, and messaging",
      "Mentorship and career opportunities",
      "Teacher verification and protected administration"
    ],
    "links": [
      {
        "label": "Open app",
        "href": "https://alumni-portal-sepia.vercel.app",
        "external": true
      },
      {
        "label": "View code",
        "href": "https://github.com/mrisahoo1/alumni-portal",
        "external": true
      }
    ]
  }
];

export const livePublicProjects = publicShowcaseProjects.filter(project =>
  project.links?.some(link => link.label === "Open app"),
);
