const highlights = [
  {
    value: "RAG",
    label: "Regulatory search",
    detail: "Volkswagen Digital Library",
    href: "#projects",
  },
  {
    value: "ESG",
    label: "Data collection",
    detail: "ESG data automation",
    href: "#projects",
  },
  {
    value: "AI Shots",
    label: "Inaugural presenter",
    detail: "AI Centre of Excellence",
    href: "#leadership",
  },
];
export function PortfolioOS() {
  return (
    <section
      id="fast-path"
      aria-label="Selected career outcomes"
      className="container-premium border-y border-white/10 py-7"
    >
      <div className="grid gap-6 sm:grid-cols-3">
        {highlights.map((item) => (
          <a
            key={item.value}
            href={item.href}
            className="group flex items-center gap-4"
          >
            <span className="text-4xl font-semibold tracking-tight text-white group-hover:text-cyan-200">
              {item.value}
            </span>
            <span>
              <span className="block text-sm text-slate-200">{item.label}</span>
              <span className="mt-1 block text-xs text-slate-500">
                {item.detail}
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
