import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectCard } from "@/components/ProjectCard";
import { featuredProjects, moreProjects } from "@/data/projects";
export const metadata: Metadata = { title: "Projects | Mrityunjay Sahoo", description: "Explore AI tools, independent apps, and professional projects by Mrityunjay Sahoo.", alternates: { canonical: "/projects" } };
export default function ProjectsPage() {
  return <>
    <PageHeading title="Projects" description="Tools for finding jobs, comparing AI answers, understanding spending, and connecting communities." />
    <nav aria-label="Project sections" className="container-premium flex flex-wrap gap-4 py-4 text-cyan-200"><a href="#demo-lab">Apps & source code</a><a href="#projects">Professional work</a></nav>
    <ProjectGallery />
    <section id="projects" className="container-premium py-12"><h2 className="text-3xl font-semibold text-white">Professional work</h2><p className="mb-7 mt-3 leading-7 text-slate-300">Projects built with employers and clients. These summaries describe my contributions; the products are not publicly available.</p><div className="grid gap-5">{featuredProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div>
    <details className="mt-6 rounded-2xl border border-white/10 p-5"><summary className="cursor-pointer text-lg text-white">More projects and contributions</summary><div className="mt-5 grid gap-4 md:grid-cols-2">{moreProjects.map(project => <article key={project.title}><h3 className="font-semibold text-white">{project.title}</h3><p className="mt-2 text-sm leading-7 text-slate-300">{project.description}</p></article>)}</div></details></section>
  </>;
}
