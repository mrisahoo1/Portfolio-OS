import { ProjectPreview } from "@/components/ProjectPreview";
import { projectPreviews } from "@/data/projectPreviews";
import { ArrowUpRight, Code2, PlayCircle } from "lucide-react";
import { publicShowcaseProjects, type Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";

function DemoCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const hasApp = project.links?.some((link) => link.label === "Open app");
  return (
    <article
      style={{
        borderTopColor: projectPreviews[project.title]?.accent ?? "#334155",
      }}
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[2rem] border bg-slate-950/65 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/40 ${featured ? "border-cyan-300/25 md:p-7" : "border-white/10"}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent"
      />
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-2xl bg-cyan-300/10 p-3 text-cyan-200">
          {hasApp ? (
            <PlayCircle className="h-5 w-5" />
          ) : (
            <Code2 className="h-5 w-5" />
          )}
        </span>
        <Badge variant={hasApp ? "success" : "muted"}>
          {hasApp ? "App + source code" : "Source code"}
        </Badge>
      </div>
      {hasApp && (
        <div className="mb-5">
          <ProjectPreview title={project.title} />
        </div>
      )}
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-200/75">
        {project.domain}
      </p>
      <h3
        className={`mt-3 font-semibold tracking-tight text-white ${featured ? "text-3xl" : "text-2xl"}`}
      >
        {project.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-slate-300">
        {project.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.slice(0, 6).map((tag) => (
          <Badge variant="muted" key={tag}>
            {tag}
          </Badge>
        ))}
      </div>
      <details className="mt-5 border-t border-white/10 pt-4">
        <summary className="cursor-pointer text-sm text-cyan-100">
          Explore the project
        </summary>
        <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-6 text-slate-300">
          {project.impact.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>
      <div className="mt-auto flex flex-wrap gap-2 pt-6">
        {project.links?.map((link) => (
          <Button
            asChild
            key={link.href}
            size="sm"
            variant={link.label === "Open app" ? "default" : "secondary"}
          >
            <a
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noreferrer" : undefined}
            >
              {link.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Button>
        ))}
      </div>
    </article>
  );
}

export function DemoLab() {
  return (
    <section id="demo-lab" className="container-premium py-24">
      <SectionHeader
        eyebrow="Public Demos / Open Source"
        title="From an idea to something you can explore."
        description="Independent projects in AI, research, finance, and community. Open the deployed apps or explore their source code."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        {publicShowcaseProjects
          .filter((project) =>
            project.links?.some((link) => link.label === "Open app"),
          )
          .map((project) => (
            <DemoCard key={project.title} project={project} />
          ))}
      </div>
      <div className="mb-5 mt-10 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-200">
            More from GitHub
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">
            Research and personal finance.
          </h3>
        </div>
        <a
          href="https://github.com/mrisahoo1"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-cyan-100"
        >
          Explore GitHub ↗
        </a>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {publicShowcaseProjects
          .filter(
            (project) =>
              !project.links?.some((link) => link.label === "Open app"),
          )
          .map((project) => (
            <DemoCard key={project.title} project={project} />
          ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-400">
        Employer and client projects are described separately. Only
        independently shareable work has public app or repository links.
      </p>
    </section>
  );
}
