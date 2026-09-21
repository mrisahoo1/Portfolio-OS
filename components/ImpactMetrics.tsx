import { Award } from "lucide-react";
import { impactMetrics } from "@/data/impact";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { SectionHeader } from "@/components/SectionHeader";
const sources = [
  "Professional experience",
  "Volkswagen Digital Library",
  "Volkswagen AI enablement",
  "ESG data collection",
  "UK legal retrieval platform",
  "Audi Neckarsulm maintenance",
];
export function ImpactMetrics() {
  return (
    <section id="impact" className="container-premium py-20">
      <SectionHeader eyebrow="Results" title="Less friction. More useful AI." />
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3">
        {impactMetrics.map((metric, index) => (
          <div key={metric.label} className="border-t border-white/15 pt-5">
            <p className="gradient-text text-5xl font-semibold tracking-tight">
              <AnimatedCounter value={metric.value} suffix={metric.suffix} />
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-300">
              {metric.label}
            </p>
            <p className="mt-2 text-xs text-slate-500">{sources[index]}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 flex items-start gap-3 border-t border-white/10 pt-6 text-sm leading-6 text-slate-400">
        <Award className="h-5 w-5 shrink-0 text-cyan-200" />
        Volkswagen recognition across innovation, culture, AIPowerX and Digital
        Library contributions.
      </p>
    </section>
  );
}
