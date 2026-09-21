import Image from "next/image";
import { projectPreviews } from "@/data/projectPreviews";

export function ProjectPreview({
  title,
  priority = false,
}: {
  title: string;
  priority?: boolean;
}) {
  const preview = projectPreviews[title];
  if (!preview) return null;
  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-slate-900">
      <div
        className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
        <span className="ml-2 truncate font-mono text-[10px] text-slate-400">
          {title} / app preview
        </span>
      </div>
      <Image
        src={preview.image}
        alt={`Screenshot of the ${title} application`}
        width={1440}
        height={960}
        priority={priority}
        sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
        className="aspect-[3/2] w-full object-cover"
      />
    </div>
  );
}
