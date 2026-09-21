import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { publicShowcaseProjects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProjectGallery({ compact = false }: { compact?: boolean }) {
  const projects = compact ? publicShowcaseProjects.slice(0, 3) : publicShowcaseProjects;
  return (
    <section id="demo-lab" className="container-premium py-10">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm text-cyan-200">Independent work</p><h2 className="mt-2 text-3xl font-semibold text-white">{compact ? "A few things I’ve built" : "Apps and open-source projects"}</h2><p className="mt-3 max-w-2xl leading-7 text-slate-300">Explore what each project does. Open an app or read the code when a link is available.</p></div>
        {compact && <Link href="/projects" className="inline-flex items-center gap-2 text-cyan-200">All projects <ArrowUpRight className="h-4 w-4" /></Link>}
      </div>
      <div className="grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map(project => (
          <article key={project.title} className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-cyan-200">{project.domain}</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">{project.title}</h3>
            <p className="mt-4 text-base leading-7 text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">{project.links?.map(link => <Button key={link.href} asChild size="sm" variant={link.label === "Open app" ? "default" : "secondary"}><a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{link.label}<ArrowUpRight className="h-3.5 w-3.5" /></a></Button>)}</div>
            <details className="mt-5 border-t border-white/10 pt-4"><summary className="cursor-pointer text-sm text-slate-300">Technical details</summary><div className="mt-4 flex flex-wrap gap-2">{project.tech.map(tag => <Badge key={tag} variant="muted">{tag}</Badge>)}</div><ul className="mt-4 list-disc space-y-2 pl-4 text-sm leading-6 text-slate-300">{project.impact.map(item => <li key={item}>{item}</li>)}</ul></details>
          </article>
        ))}
      </div>
    </section>
  );
}
