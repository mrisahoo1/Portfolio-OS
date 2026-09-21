import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
const aiShotsLink =
  "https://www.linkedin.com/posts/vwgdigitalsolutionsindia_volkswagengrouptechnologysolutionsindia-technologyleadership-activity-7442251752776785920--mkW";
const items = [
  [
    "AIPowerX",
    "Led organization-wide AI enablement at Volkswagen, with 98% adoption.",
  ],
  [
    "AI Shots",
    "Started and solely led the AI awareness initiative featured on Volkswagen LinkedIn.",
  ],
  [
    "AI Champions",
    "Contributed specialized AI training and technical sessions for organization-wide growth.",
  ],
  [
    "TechBytes",
    "Hosted community-driven technology showcases and product demos.",
  ],
  [
    "TEDx NIIT University",
    "CEM Team Member in my first year and Lead Curator in my second.",
  ],
];
export function Leadership() {
  return (
    <section id="leadership" className="container-premium py-20">
      <SectionHeader
        eyebrow="Leadership & community"
        title="Good AI needs people who understand it."
        description="Beyond building systems, I help teams learn, experiment and adopt them."
      />
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative min-h-96 overflow-hidden rounded-[2rem] border border-white/10">
          <Image
            src="/images/MS-1.jpg"
            alt="Mrityunjay Sahoo beside a spacesuit exhibit"
            fill
            sizes="(min-width: 1024px) 450px, 100vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-100">
              Curiosity, shared.
            </p>
            <p className="mt-2 text-2xl font-semibold">
              Build. Explain. Bring people along.
            </p>
          </div>
        </div>
        <div>
          <div className="divide-y divide-white/10">
            {items.map(([title, body]) => (
              <article
                key={title}
                className="grid gap-3 py-4 first:pt-0 sm:grid-cols-[130px_1fr]"
              >
                <h3 className="font-medium text-white">{title}</h3>
                <p className="text-sm leading-6 text-slate-400">{body}</p>
              </article>
            ))}
          </div>
          <a
            href={aiShotsLink}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center justify-between gap-5 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.07] p-5 text-sm text-cyan-100"
          >
            <span>
              <span className="block font-medium">
                Watch AI Shots on Volkswagen LinkedIn
              </span>
              <span className="mt-1 block text-xs text-slate-400">
                The public feature from Volkswagen Group Technology Solutions
                India
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
