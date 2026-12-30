import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Bot,
  ChartColumn,
  ClipboardList,
  Database,
  Trophy,
  FileSearch,
  Globe,
  GraduationCap,
  MapPin,
  Mic,
  Network,
  Play,
  Radio,
  Route,
  Sparkles,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { chapters, episodes } from "@/data/journey";
import styles from "./Evidence.module.css";

type Exhibit = [label: string, href: string, art: LucideIcon | string];
const maintenance: Exhibit = [
  "Maintenance Copilot",
  "/projects#maintenance-copilot",
  Wrench,
];
const library: Exhibit = [
  "Digital Library",
  "/projects#digital-library",
  FileSearch,
];
const evidence: Exhibit[][] = [
  [
    ["Navi Mumbai", "/about#early-years", MapPin],
    ["Meet Mrityunjay", "/about", "/work/rider.webp"],
  ],
  [
    ["Football", "/about#early-years", "/images/scene-1.webp"],
    ["Kanishka House", "/about#school", Trophy],
    ["Vice President", "/about#alumni", "/work/alumni-2026.webp"],
  ],
  [
    ["Nano EPL win", chapters[2].href, "/work/nano-band-thumb.webp"],
    ["TEDx curator", "/about#early-years", Mic],
    ["Coursework", "/about#education", GraduationCap],
  ],
  [
    ["Assessment design", "/experience#mettl", ClipboardList],
    ["Industry practice", "/about#education", BookOpen],
  ],
  [maintenance, library, ["Global teams", "/experience#international", Globe]],
  [
    library,
    ["Retrieval skills", "/about#expertise", Database],
    ["RAG Battle Arena", "/projects/rag-battle-arena", "/work/compare.webp"],
  ],
  [
    ["Watch AI Shots", episodes[0].url, Play],
    ["Tech Bytes", "/about#leadership", Radio],
    ["Recognition", "/cv#leadership", BadgeCheck],
  ],
  [
    ["Legal Graph-RAG", "/experience#latent", Network],
    ["Semantic Kernel", "/about#expertise", Sparkles],
  ],
  [
    ["Financial agents", "/experience#snapwork", Wallet],
    ["Agent workflows", "/about#expertise", Route],
  ],
  [
    ["AI assistant", "/experience#momentum", Bot],
    ["Data engineering", "/about#expertise", ChartColumn],
    ["Global teams", "/experience#international", Globe],
  ],
  [
    [
      "Testing AI tutors",
      "/research/productivity-learning",
      "/studies/productivity-learning.webp",
    ],
    [
      "Robots in clutter",
      "/research/humanoid-perception",
      "/studies/humanoid-perception.webp",
    ],
    [
      "Delivery & shops",
      "/research/quick-commerce",
      "/studies/quick-commerce.webp",
    ],
  ],
  [
    ["FruitLocal", "/projects/fruitlocal", "/work/fruitlocal.webp"],
    ["RAG Battle Arena", "/projects/rag-battle-arena", "/work/rag.webp"],
    ["Trailhead · Job Search Engine", "/projects/job-search-engine", "/work/job.webp"],
    ["RupeeLens", "/projects/rupeelens", "/work/rupeelens.webp"],
  ],
  [
    ["Case studies", "/research", "/studies/humanoid-perception.webp"],
    ["Projects", "/projects", "/work/fruitlocal.webp"],
    ["Experience", "/experience", "/images/scene-4.webp"],
  ],
];

export default function Evidence({
  index,
  spoken,
  cue,
  campus,
}: {
  index: number;
  spoken: string;
  cue: number;
  campus: number;
}) {
  const cues: Record<number, string[]> = {
    1: ["football", "Kanishka", "alumni"],
    2: ["Nano", "speakers"],
    4: ["Maintenance"],
    5: ["scanned", "trace"],
    6: ["AI Shots", "Tech Bytes", "letter"],
    7: ["company", "Semantic Kernel"],
    8: ["Rent", "Spend Analyzer"],
    9: ["assistant", "access", "South Africa"],
    10: ["AI tutor", "robot", "shop"],
    11: ["FruitLocal", "Battle", "job", "dashboard"],
    12: ["case studies", "project", "timeline"],
  };
  const matches = (cues[index] ?? []).map((term) => spoken.indexOf(term));
  const highlight = matches.indexOf(Math.max(0, ...matches));

  const step = Math.max(0, Math.min(2, cue));
  const features: Record<number, [string, string, string, string?][]> = {
    2: [
      [
        "Winning certificate",
        "NIIT University · 2019",
        "/nano-epl",
        "/work/nano-award-thumb.webp",
      ],
      [
        "Erasmus+ connection",
        "View the university’s certificate",
        "/nano-epl",
        "/work/nano-award-thumb.webp",
      ],
      [
        "Healistic H1",
        "Five measurements, one mobile app",
        "/nano-epl#wristband",
        "/work/nano-band-thumb.webp",
      ],
    ],
    4: [
      [
        "Maintenance Copilot",
        "Audi · Neckarsulm",
        "/projects#maintenance-copilot",
      ],
      [
        "Maintenance Copilot",
        "Azure retrieval assistant · Audi",
        "/projects#maintenance-copilot",
      ],
      [
        "Maintenance Copilot",
        "SAP repairs + manuals → cited answers",
        "/projects#maintenance-copilot",
      ],
    ],
    5: [
      [
        "Digital Library",
        "Regulatory search · United States",
        "/projects#digital-library",
      ],
      [
        "Digital Library",
        "Scanned documents + tables",
        "/projects#digital-library",
      ],
      [
        "Digital Library",
        "Answers linked to the original page",
        "/projects#digital-library",
      ],
    ],
    6: [
      ["AI Shots", "Co-lead · Watch the first episode", episodes[0].url],
      ["Tech Bytes", "Weekly sessions for colleagues", "/about#leadership"],
      ["Recognition", "A letter sent home", "/cv#leadership"],
    ],
  };
  if (features[index]) {
    // The university introduction precedes the three Nano EPL cues.
    const active =
      index === 2 ? (campus ? 2 : Math.max(0, Math.min(2, cue - 1))) : step;
    const [name, detail, url, photo] = features[index][active];
    if (index === 2 && campus === 2)
      return (
        <Link className={styles.feature} href="/about#early-years">
          <Mic />
          TEDxNIITUniversity · Lead curator ↗
        </Link>
      );
    const Symbol =
      index === 2
        ? Mic
        : index === 6
          ? [Play, Radio, BadgeCheck][active]
          : index === 5
            ? [BookOpen, FileSearch, ClipboardList][active]
            : [Wrench, Network, Database][active];
    return (
      <nav aria-label="Chapter highlights">
        <Link className={styles.feature} href={url}>
          <span key={active} data-award={index === 2 && active !== 2}>
            {photo ? (
              <Image width={116} height={76} src={photo} alt="" unoptimized />
            ) : (
              <Symbol size={36} />
            )}
            <span>
              <b>{name}</b>
              {detail}
            </span>
          </span>
          <ArrowUpRight size={20} />
        </Link>
        <div className={styles.related}>
          {index === 2 && (
            <a href="/work/nano-award.jpg" target="_blank" rel="noreferrer">
              Certificate ↗
            </a>
          )}
          {evidence[index]
            .filter(([, href]) => href !== url)
            .map(([label, href]) => (
              <Link key={href} href={href}>
                {label} ↗
              </Link>
            ))}
        </div>
      </nav>
    );
  }
  return (
    <nav key={index} aria-label="Chapter highlights" className={styles.row}>
      {evidence[index]?.map(([title, href, Art], i) => (
        <Link
          className={styles.card}
          data-current={highlight === i}
          key={title}
          href={href}
        >
          <span className={styles.art}>
            {typeof Art === "string" ? (
              <Image src={Art} alt="" width={200} height={100} unoptimized />
            ) : (
              <Art size={24} aria-hidden />
            )}
            <ArrowUpRight size={14} className={styles.arrow} aria-hidden />
          </span>
          <span className={styles.title}>{title}</span>
        </Link>
      ))}
    </nav>
  );
}
