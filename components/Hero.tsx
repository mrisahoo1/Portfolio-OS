"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { livePublicProjects } from "@/data/projects";
import { projectPreviews } from "@/data/projectPreviews";
import { ProjectPreview } from "@/components/ProjectPreview";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [selected, setSelected] = useState(0);
  const project = livePublicProjects[selected];
  const preview = projectPreviews[project.title];
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-12 pt-28 md:pb-16 md:pt-32"
    >
      <div className="container-premium grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div className="hero-enter">
          <div className="mb-7 flex items-center gap-4">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/20">
              <Image
                src="/images/MS-3.jpg"
                alt="Mrityunjay Sahoo"
                fill
                sizes="240px"
                priority
                className="object-cover object-[50%_28%] scale-[2.5] origin-[50%_28%]"
              />
            </div>
            <div>
              <p className="text-lg font-medium text-white">{profile.name}</p>
              <p className="mt-1 text-sm text-slate-400">AI Engineer / India</p>
              <p className="mt-2 flex items-center gap-2 text-xs text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Open to global opportunities
              </p>
            </div>
          </div>
          <h1 className="max-w-xl text-[clamp(2.5rem,4.3vw,3.9rem)] font-semibold leading-[1.07] tracking-[-0.055em] text-white">
            AI engineering.
            <br />
            <span className="gradient-text">Built for real work.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-slate-300">
            I build enterprise-grade GenAI, RAG and agentic AI systems that turn
            complex workflows into usable products.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Across financial services, legal knowledge and industrial
            operations. Currently building agentic AI for BFSI.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#demo-lab">
                Explore my work <ArrowDownRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={profile.resume} download>
                Download Resume <Download className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <a
            href="#ask"
            className="mt-5 inline-flex items-center gap-2 text-sm text-cyan-100 hover:underline"
          >
            Have a question? Ask my portfolio{" "}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="hero-enter min-w-0 rounded-[1.75rem] border border-white/15 bg-slate-950/70 p-4 shadow-[0_20px_90px_-30px_rgba(34,211,238,0.22)] md:p-5">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-200">
              Selected independent work
            </p>
            <span className="font-mono text-xs text-slate-500">
              0{selected + 1} / 03
            </span>
          </div>
          <div
            className="mb-4 flex gap-2"
            aria-label="Choose a project preview"
          >
            {livePublicProjects.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelected(index)}
                aria-pressed={index === selected}
                aria-label={`Preview ${item.title}`}
                className={`flex-1 rounded-lg border px-2 py-2 text-xs transition ${index === selected ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-100" : "border-white/10 text-slate-400 hover:text-white"}`}
              >
                {["RAG Arena", "Job Search", "Alumni"][index]}
              </button>
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <ProjectPreview title={project.title} priority={selected === 0} />
            <div className="mt-5 flex items-start justify-between gap-3">
              <h2 className="text-xl font-semibold tracking-tight">
                {project.title}
              </h2>
              <span className="shrink-0 rounded-full bg-emerald-300/10 px-2 py-1 text-[10px] text-emerald-200">
                Live app
              </span>
            </div>
            <p className="mt-2 min-h-[4.5rem] text-sm leading-6 text-slate-400">
              {preview?.outcome ?? project.description}
            </p>
            <div className="mt-3 flex gap-5">
              {project.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-cyan-100 hover:underline"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
