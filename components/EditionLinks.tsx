import Link from "next/link";
import { BookOpen, FileText } from "lucide-react";
import { editions } from "@/lib/editions";
export function EditionLinks({ slug }: { slug: string }) {
  const edition = editions.find((item) => item.slug === slug);
  if (!edition) return null;
  return (
    <div className="actions editions">
      <Link className="button" href={"/read/" + slug}>
        <BookOpen aria-hidden />
        View Case Study
      </Link>
      <a className="button" href={edition.pdf}>
        <FileText aria-hidden />
        View original PDF
      </a>
    </div>
  );
}
