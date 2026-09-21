import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <article className="group grid gap-5 rounded-2xl border border-white/10 bg-slate-950/60 p-5 transition hover:border-cyan-300/25 md:grid-cols-[48px_1fr] md:p-7">
      <span className="font-mono text-sm text-cyan-200/50">0{index + 1}</span>
      <div>
        <p className="text-xs text-cyan-200/80">{project.domain}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-300">
          {project.description}
        </p>
        <p className="mt-4 border-l-2 border-cyan-300/60 pl-3 text-sm text-cyan-100">
          {project.impact[0]}
        </p>
        <details className="mt-5">
          <summary className="cursor-pointer text-sm text-slate-400 hover:text-white">
            Technical details & contributions
          </summary>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((tag) => (
              <Badge key={tag} variant="muted">
                {tag}
              </Badge>
            ))}
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-6 text-slate-400">
            {(project.details ?? project.impact).map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </details>
      </div>
    </article>
  );
}
