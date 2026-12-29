import { readingGuide } from "@/lib/readingGuide";
import { readFile } from "node:fs/promises";
import path from "node:path";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { editions } from "@/lib/editions";
import { Controls } from "./controls";
import css from "./reader.module.css";

type Run = { text: string; href?: string };
type Block =
  | { kind: "table"; rows: string[][] }
  | {
      kind: "figure";
      caption: Run[];
      file: string;
      width: number;
      height: number;
    }
  | {
      kind: "p" | "title" | "label" | "heading" | "sub" | "bullet";
      runs: Run[];
    };
type Route = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return editions.map(({ slug }) => ({ slug }));
}
async function getEdition({ params }: Route) {
  const { slug } = await params;
  return editions.find((e) => e.slug === slug) ?? notFound();
}
export async function generateMetadata(route: Route) {
  const e = await getEdition(route);
  return {
    title: e.title,
    description: e.question,
    alternates: { canonical: "/read/" + e.slug },
    openGraph: {
      type: "article",
      title: e.title,
      description: e.question,
      images: [
        e.slug === "fruitlocal"
          ? "/images/scene-11.webp"
          : "/studies/" + e.slug + ".webp",
      ],
    },
  };
}
function Runs({ runs }: { runs: Run[] }) {
  return runs.map(({ text, href }, i) =>
    href ? (
      <a href={href} key={i}>
        {text}
      </a>
    ) : (
      text
    ),
  );
}
function blockView(block: Block, key: number, first: boolean) {
  if (block.kind === "figure") {
    const src = "/studies/figures/" + block.file;
    return (
      <figure key={key}>
        <a href={src} aria-label={"Enlarge " + block.caption[0].text}>
          <Image
            src={src}
            alt={block.caption[0].text}
            width={block.width}
            height={block.height}
            unoptimized
          />
        </a>
        <figcaption>
          <Runs runs={block.caption} />
        </figcaption>
      </figure>
    );
  }
  if (block.kind === "table") {
    const [head, ...rows] = block.rows;
    return (
      <div
        key={key}
        role="region"
        aria-label={head.join(", ")}
        tabIndex={0}
        className={css.table}
      >
        <table>
          <thead>
            <tr>
              {head.map((cell, i) => (
                <th scope="col" key={i}>
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={j}>{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  const body = <Runs runs={block.runs} />;
  switch (block.kind) {
    case "title":
      return <h1 key={key}>{body}</h1>;
    case "heading":
      return <h2 key={key}>{body}</h2>;
    case "sub":
      return first ? (
        <h2 key={key} className={css.sub}>
          {body}
        </h2>
      ) : (
        <h3 key={key}>{body}</h3>
      );
    case "label":
      return (
        <p className={css.label} key={key}>
          {body}
        </p>
      );
    default:
      return <p key={key}>{body}</p>;
  }
}
function section(blocks: Block[], first: boolean) {
  const elements = [];
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].kind === "bullet") {
      const start = i,
        items = [];
      while (blocks[i]?.kind === "bullet") {
        const item = blocks[i];
        if (item.kind === "bullet")
          items.push(
            <li key={i}>
              <Runs runs={item.runs} />
            </li>,
          );
        i++;
      }
      elements.push(<ul key={start}>{items}</ul>);
      i--;
    } else elements.push(blockView(blocks[i], i, first));
  }
  return elements;
}
export default async function Reader(route: Route) {
  const e = await getEdition(route);
  const guide = readingGuide[e.slug];
  const pages: Block[][] = JSON.parse(
    await readFile(
      path.join(process.cwd(), "data", "readers", e.slug + ".json"),
      "utf8",
    ),
  );
  const titles = pages.map((page) => {
    const heading = page.find((b) => b.kind === "heading");
    return heading && "runs" in heading
      ? heading.runs
          .map((r) => r.text)
          .join("")
          .replace(/^\d+\s+/, "")
      : "Introduction";
  });
  return (
    <main className={css.reader}>
      <div className={css.bar}>
        <Link href={e.summary}>
          <ArrowLeft size={16} />
          Interactive overview
        </Link>
        <a href={e.pdf}>
          View original PDF <ArrowUpRight size={16} />
        </a>
      </div>
      <div className={css.spread}>
        <Controls titles={titles} />
        <article>
          <div className={css.brief}>
            <div>
              <b>{guide.approach}</b>
              <p>{guide.observation}</p>
              <small>{guide.boundary}</small>
              <a href={"#page-" + guide.page}>{guide.action} ↓</a>
            </div>
            <a
              href={"/studies/figures/" + guide.figure + ".png"}
              aria-label="Enlarge the original figure"
            >
              <Image
                alt=""
                src={"/studies/figures/" + guide.figure + ".png"}
                width={340}
                height={232}
                unoptimized
              />
            </a>
          </div>
          {pages.map((blocks, index) => (
            <section
              data-sheet={index + 1}
              id={"page-" + (index + 1)}
              key={index}
            >
              {index === 0 && e.slug === "fruitlocal" && (
                <p className={css.label}>Mrityunjay Sahoo · December 2026</p>
              )}
              {section(blocks, index === 0)}
              <footer>
                <a href={e.pdf + "#page=" + (index + 1)}>
                  PDF page {index + 1} of {pages.length} ↗
                </a>
                {index < pages.length - 1 && (
                  <a href={"#page-" + (index + 2)}>{titles[index + 1]} ↓</a>
                )}
              </footer>
            </section>
          ))}
          <div className={css.end}>
            <a href={e.pdf} download>
              <Download size={16} />
              Download PDF
            </a>
            {e.archive && (
              <a href={e.archive} download>
                MathDial reproducibility files
              </a>
            )}
            <a href="#page-1">Back to top ↑</a>
          </div>
        </article>
      </div>
    </main>
  );
}
