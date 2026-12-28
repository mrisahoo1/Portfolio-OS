import Link from "next/link";
import { projects } from "@/lib/projectCases";
import styles from "./lab.module.css";

export const metadata = {
  title: "Engineering projects",
  description:
    "Explore four engineering projects through working examples of retrieval, stock reservations, ranking and reconciliation.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <main className="page">
      <p className="eyebrow">Engineering workshop</p>
      <h1>Selected projects</h1>
      <div className={styles.index}>
        {projects.map((project) => (
          <Link key={project.slug} href={"/projects/" + project.slug}>
            <span className="eyebrow">{project.field}</span>
            <h2>{project.title} ↗</h2>
            <p>{project.question}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
