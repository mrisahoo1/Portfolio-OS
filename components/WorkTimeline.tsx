import { experiences } from "@/data/experience";
import { SectionHeader } from "@/components/SectionHeader";
export function WorkTimeline() {
  return (
    <section id="work" className="container-premium py-20">
      <SectionHeader
        eyebrow="Experience"
        title="From enterprise knowledge to autonomous workflows."
      />
      <div className="border-l border-white/15 pl-6 md:pl-10">
        {experiences.map((item, index) => (
          <article
            key={item.company}
            className="relative grid gap-3 border-b border-white/10 py-7 first:pt-0 last:border-0 md:grid-cols-[230px_1fr] md:gap-12"
          >
            <span
              className={`absolute -left-[29px] top-8 h-2 w-2 rounded-full md:-left-[45px] ${index === 0 ? "!top-1 bg-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.6)]" : "bg-slate-600"}`}
            />
            <div>
              <p className="font-mono text-xs text-cyan-200/80">
                {item.period}
              </p>
              <h3 className="mt-2 text-lg font-medium">{item.company}</h3>
            </div>
            <div>
              <p className="text-base font-medium text-white">{item.role}</p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                {item.focus}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
