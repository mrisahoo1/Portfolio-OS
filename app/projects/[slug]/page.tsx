import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { EditionLinks } from "@/components/EditionLinks";
import dynamic from "next/dynamic";
import { projects, repoUrl } from "@/lib/projectCases";
import styles from "../lab.module.css";

const ProjectsLab = dynamic(() => import("@/components/ProjectsLab"));
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Route = { params: Promise<{ slug: string }> };

async function findProject({ params }: Route) {
  const { slug } = await params;
  return projects.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(route: Route): Promise<Metadata> {
  const project = await findProject(route);
  return {
    title: project.title,
    description: project.question,
    alternates: { canonical: "/projects/" + project.slug },
    openGraph: {
      title: project.title,
      description: project.question,
      images: project.image ? ["/work/" + project.image] : undefined,
    },
  };
}

export default async function Project(route: Route) {
  const project = await findProject(route);
  return (
    <main className="page">
      <Link href="/projects" className="eyebrow">
        ← Projects
      </Link>
      <h1>{project.title}</h1>
      <p className={styles.question}>{project.question}</p>
      <div className="actions">
        <a className="button" href={repoUrl(project)}>
          GitHub ↗
        </a>

        {project.live && (
          <a className="button" href={project.live}>
            Live demo ↗
          </a>
        )}
      </div>
      {project.slug === "fruitlocal" && <EditionLinks slug="fruitlocal" />}
      <figure className="appCapture">
        {["fruitlocal", "rupeelens", "job-search-engine"].includes(
          project.slug,
        ) ? (
          <video
            aria-label={project.title + " demo with synthetic data"}
            controls
            playsInline
            muted
            preload="none"
            poster={"/work/" + project.image}
            className={styles.screen}
            src={"/work/" + project.slug + ".webm"}
          />
        ) : (
          <Image
            unoptimized
            className={styles.screen}
            src={"/work/" + project.image}
            width={1366}
            height={860}
            alt={
              project.slug === "rag-battle-arena"
                ? "Retrieval Lab showing passage scores and ranks across four pipelines"
                : project.title + " application interface"
            }
          />
        )}
        <figcaption>
          {project.demoHint ??
            "Local prototype · Simulated payments · No verified merchant pilot"}
        </figcaption>
      </figure>
      <ProjectsLab slug={project.slug} />
      <div className={styles.notes}>
        <h2>Architecture</h2>
        <p>{project.architecture}</p>
        <h2>What I check</h2>
        <p>{project.test}</p>
        <h2>Limits and next steps</h2>
        <p>{project.next}</p>
        <Link className="button" href={"/research/" + project.related[0]}>
          {project.related[1]} →
        </Link>
      </div>
    </main>
  );
}
