"use client";
import {
  navigationItems,
  useActiveSection,
} from "@/components/NavigationContext";
export function SectionRail() {
  const active = useActiveSection();
  return (
    <aside
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 2xl:block"
      aria-label="Quick section navigation"
    >
      <div className="rounded-full border border-white/10 bg-slate-950/80 p-1.5 backdrop-blur-xl">
        {navigationItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            aria-label={`Jump to ${item.label}`}
            aria-current={
              active === item.href.slice(1) ? "location" : undefined
            }
            className={`group relative flex h-9 w-8 items-center justify-center rounded-full transition ${active === item.href.slice(1) ? "bg-cyan-300/15 text-cyan-200" : "text-slate-500 hover:text-white"}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            <span className="pointer-events-none absolute right-11 rounded-full border border-white/10 bg-slate-950 px-3 py-1 text-xs whitespace-nowrap text-slate-200 opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
              {item.label}
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}
