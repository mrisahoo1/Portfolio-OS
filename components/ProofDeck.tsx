"use client";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Download,
  Mail,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { livePublicProjects } from "@/data/projects";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/components/NavigationContext";

const steps = ["Overview", "Selected work", "Results", "Contact"];
export function ProofDeck() {
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState(false);
  const active = useActiveSection();
  const compact = visited || active !== "home";
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) {
          setStep(0);
          setVisited(true);
        }
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Open guided portfolio tour"
          className={`fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border border-cyan-300/30 bg-slate-950/95 p-3 text-sm text-cyan-100 shadow-xl backdrop-blur-xl hover:bg-slate-900 ${active === "contact" ? "hidden" : ""}`}
        >
          <Compass className="h-4 w-4" />
          <span className={compact ? "sr-only" : ""}>Take a quick tour</span>
        </button>
      </DialogTrigger>
      <DialogContent className="h-[min(620px,calc(100dvh-1.5rem))] max-w-2xl">
        <DialogHeader className="pr-10">
          <DialogTitle>A quick introduction</DialogTitle>
          <DialogDescription>
            Four stops. Explore at your own pace.
          </DialogDescription>
        </DialogHeader>
        <div
          className="grid shrink-0 grid-cols-4 gap-1 border-b border-white/10 pb-4"
          aria-label="Tour steps"
        >
          {steps.map((label, index) => (
            <button
              type="button"
              key={label}
              onClick={() => setStep(index)}
              aria-current={step === index ? "step" : undefined}
              className={`rounded-xl px-1 py-2 text-[11px] sm:text-sm ${step === index ? "bg-cyan-300/15 text-cyan-100" : "text-slate-400 hover:text-white"}`}
            >
              <span className="mb-1 block font-mono text-[10px]">
                0{index + 1}
              </span>
              {label}
            </button>
          ))}
        </div>
        <div
          key={step}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-2 scrollbar-chat"
          role="region"
          aria-label={steps[step]}
          tabIndex={0}
        >
          <p className="sr-only" role="status">
            Step {step + 1} of 4: {steps[step]}
          </p>
          {step === 0 && (
            <div className="py-3">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-200">
                Mrityunjay Sahoo / AI Engineer
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight">
                Enterprise experience.
                <br />A builder&apos;s approach.
              </h3>
              <p className="mt-5 text-base leading-7 text-slate-300">
                I build retrieval systems, AI agents and automation for
                financial services, legal knowledge and industrial teams.
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                My work spans Volkswagen, Latent Bridge and SnapWork, alongside
                independent products you can try and inspect on GitHub.
              </p>
              <DialogClose asChild>
                <a
                  href="#work"
                  className="mt-6 inline-flex items-center gap-2 text-sm text-cyan-100"
                >
                  Explore my experience <ArrowUpRight className="h-4 w-4" />
                </a>
              </DialogClose>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-3 py-2">
              {livePublicProjects.map((project) => (
                <article
                  key={project.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"
                >
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {project.description}
                  </p>
                  <div className="mt-3 flex gap-5">
                    {project.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm text-cyan-100"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
          {step === 2 && (
            <div className="py-3">
              <h3 className="text-2xl font-semibold">
                Results in real workflows.
              </h3>
              <div className="mt-5 space-y-4">
                {[
                  ["RAG", "Regulatory search", "Volkswagen Digital Library"],
                  ["20%", "Less manual data collection", "ESG automation"],
                  [
                    "15%",
                    "Better retrieval relevance",
                    "UK legal retrieval platform",
                  ],
                  ["AI Shots", "Inaugural presenter", "Volkswagen"],
                ].map(([value, label, source]) => (
                  <div
                    key={label}
                    className="flex items-center gap-5 border-b border-white/10 pb-4"
                  >
                    <span className="w-20 shrink-0 text-3xl font-semibold text-cyan-100">
                      {value}
                    </span>
                    <div>
                      <p className="text-sm">{label}</p>
                      <p className="mt-1 text-xs text-slate-500">{source}</p>
                    </div>
                  </div>
                ))}
              </div>
              <DialogClose asChild>
                <a
                  href="#projects"
                  className="mt-5 inline-flex text-sm text-cyan-100"
                >
                  Read the project summaries
                </a>
              </DialogClose>
            </div>
          )}
          {step === 3 && (
            <div className="py-5">
              <p className="text-xs uppercase tracking-widest text-emerald-200">
                Open to global opportunities
              </p>
              <h3 className="mt-4 text-3xl font-semibold">
                Let&apos;s talk about what you&apos;re building.
              </h3>
              <p className="mt-5 text-sm leading-7 text-slate-400">
                AI Engineer, GenAI Engineer, Applied AI and Agentic AI roles.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild>
                  <a href={`mailto:${profile.email}`}>
                    <Mail className="h-4 w-4" />
                    Email me
                  </a>
                </Button>
                <Button asChild variant="secondary">
                  <a href={profile.resume} download>
                    <Download className="h-4 w-4" />
                    Resume
                  </a>
                </Button>
              </div>
              <div className="mt-6 flex gap-5 text-sm text-cyan-100">
                <a href={profile.linkedIn} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center justify-between border-t border-white/10 pt-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setStep(step - 1)}
            disabled={step === 0}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <span className="font-mono text-xs text-slate-500">
            {step + 1} / 4
          </span>
          {step < 3 ? (
            <Button size="sm" onClick={() => setStep(step + 1)}>
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <DialogClose asChild>
              <Button size="sm">Keep exploring</Button>
            </DialogClose>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
