import Link from "next/link";
import { EditionLinks } from "@/components/EditionLinks";
import Image from "next/image";
import { notFound } from "next/navigation";
import { studies } from "@/lib/studies";
import ResearchExhibit from "@/components/ResearchExhibit";
import styles from "../research.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }));
}

async function getStudy({ params }: Props) {
  const { slug } = await params;
  return studies.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const study = await getStudy(props);
  return {
    title: study.title,
    description: study.question,
    alternates: { canonical: `/research/${study.slug}` },
    openGraph: {
      title: study.title,
      description: study.question,
      images: [`/studies/${study.slug}.webp`],
    },
  };
}

export default async function StudyPage(props: Props) {
  const study = await getStudy(props);
  const next = studies[(studies.indexOf(study) + 1) % studies.length];
  return (
    <main className="page">
      <Link href="/research">← All research</Link>
      <article className={styles.article}>
        <p className="eyebrow">Independent study · {study.topic}</p>
        <h1>{study.title}</h1>
        <div className={styles.lead}>
          <figure>
            <Image
              width={768}
              height={512}
              src={`/studies/${study.slug}.webp`}
              alt={study.alt}
              unoptimized
            />
            <figcaption>AI-generated illustration</figcaption>
          </figure>
          <div>
            <h2>{study.question}</h2>
            <p>{study.abstract}</p>
            <EditionLinks slug={study.slug} />
            <a href="#exhibit">Try the interactive exhibit ↓</a>
          </div>
        </div>
        <div className={styles.prose}>
          <h2>How I approached it</h2>
          <p>{study.method}</p>
          <h2>What the evidence shows</h2>
          <p>{study.evidence}</p>
          <section
            id="exhibit"
            className={styles.exhibit}
            aria-label="Interactive exhibit"
          >
            <ResearchExhibit slug={study.slug} />
          </section>
          <h2>Limits and next steps</h2>
          <p>{study.next}</p>
          <p className="muted">{study.tools}</p>
          <h2>Sources</h2>
          <p>
            Figures from my independent case study, <cite>{study.title}</cite>.
          </p>
          {study.source && (
            <p>
              <a href={study.source.url}>{study.source.label} ↗</a>
            </p>
          )}
          <div className="actions">
            {study.pdfUrl && (
              <>
                <a download={study.document} href={study.pdfUrl}>
                  Download PDF
                </a>
              </>
            )}
            {study.archiveUrl && (
              <a download href={study.archiveUrl}>
                Download MathDial reproducibility files (ZIP)
              </a>
            )}
          </div>
          <hr />
          <Link href={`/research/${next.slug}`}>
            Next study · {next.title} →
          </Link>
        </div>
      </article>
    </main>
  );
}
