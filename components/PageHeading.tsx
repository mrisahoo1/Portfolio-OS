import Link from "next/link";

export function PageHeading({ title, description }: { title: string; description: string }) {
  return <div className="container-premium pb-4 pt-10 md:pt-14"><Link href="/" className="text-sm text-slate-400 hover:text-white">← Home</Link><h1 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-5xl">{title}</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{description}</p></div>;
}
