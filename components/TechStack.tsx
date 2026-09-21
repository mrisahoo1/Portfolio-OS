"use client";
import { useState } from "react";
import { skillCategories, skills, type SkillCategory } from "@/data/skills";
import { SectionHeader } from "@/components/SectionHeader";
const core = [
  "Python",
  "FastAPI",
  "LangGraph",
  "Semantic Kernel",
  "RAG",
  "pgvector",
  "Azure",
  "Docker",
];
export function TechStack() {
  const [active, setActive] = useState<SkillCategory | "All" | "Core tools">(
    "Core tools",
  );
  const [expanded, setExpanded] = useState(false);
  const filtered =
    active === "Core tools"
      ? skills.filter((skill) => core.includes(skill.name))
      : active === "All"
        ? skills
        : skills.filter((skill) => skill.category === active);
  const visible = expanded ? filtered : filtered.slice(0, 8);
  return (
    <section id="stack" className="container-premium py-20">
      <SectionHeader
        eyebrow="AI engineering stack"
        title="The tools behind the systems."
        description="My core toolkit, with the wider stack available by category."
      />
      <div className="mb-7 flex flex-wrap gap-2" aria-label="Skill categories">
        {(["Core tools", ...skillCategories] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => {
              setActive(category);
              setExpanded(false);
            }}
            className={`rounded-full border px-3 py-2 text-xs transition ${active === category ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-100" : "border-white/10 text-slate-400 hover:text-white"}`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((skill) => (
          <article
            key={skill.name}
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition hover:border-cyan-300/30"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              {skill.category}
            </p>
            <h3 className="mt-2 text-lg font-medium">{skill.name}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              {skill.usedFor}
            </p>
          </article>
        ))}
      </div>
      <p className="sr-only" role="status">
        {filtered.length} tools in {active}.
      </p>
      {filtered.length > 8 && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-5 rounded-full border border-white/15 px-4 py-2 text-sm text-cyan-100"
        >
          {expanded ? "Show fewer tools" : `Show all ${filtered.length} tools`}
        </button>
      )}
      <p className="mt-6 text-sm leading-7 text-slate-400">
        I care less about tool worship and more about building AI systems that
        survive production.
      </p>
    </section>
  );
}
