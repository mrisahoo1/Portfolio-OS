import { featuredProjects, moreProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
export function FeaturedProjects() {
  return (
    <section id="projects" className="container-premium py-20">
      <SectionHeader
        eyebrow="Enterprise work"
        title="AI built around the work people actually do."
        description="Document discovery, financial decisioning and sustainability automation. Selected contributions from my professional roles."
      />
      <div className="grid gap-4">
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
      <p className="mt-4 text-xs leading-6 text-slate-500">
        Employer-owned systems. Summaries exclude confidential data and
        implementation details; public demos are not available.
      </p>
      <details className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
        <summary className="cursor-pointer text-base font-medium text-cyan-100">
          Explore {moreProjects.length} more contributions
        </summary>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {moreProjects.map((project) => (
            <article
              key={project.title}
              className="border-t border-white/10 pt-4"
            >
              <p className="text-xs text-cyan-200/70">{project.domain}</p>
              <h3 className="mt-2 font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </details>
    </section>
  );
}
