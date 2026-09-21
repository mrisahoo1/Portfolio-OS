import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="container-premium grid items-center gap-10 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:py-20">
      <div>
        <p className="mb-5 text-sm font-medium text-cyan-200">AI Engineer · India · Open to global opportunities</p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-6xl">I build AI that helps people get things done.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">I’m Mrityunjay Sahoo. I build software that finds answers in complex documents, automates repetitive work, and helps people make better decisions.</p>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-400">My work spans banking, legal research, and manufacturing, using generative AI, document search (RAG), and AI agents.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg"><Link href="/projects">See my projects <ArrowUpRight className="h-4 w-4" /></Link></Button>
          <Button asChild variant="secondary" size="lg"><a href={profile.resume} download>Download resume <Download className="h-4 w-4" /></a></Button>
        </div>
      </div>
      <figure className="relative mx-auto w-full max-w-48 lg:max-w-sm">
        <Image src="/images/MS-1.jpg" alt="Mrityunjay Sahoo" width={480} height={560} priority className="aspect-[4/5] w-full rounded-3xl object-cover" />
        <figcaption className="mt-4 text-sm text-slate-300">Mrityunjay Sahoo <span className="text-slate-500">/ AI Engineer</span></figcaption>
      </figure>
    </section>
  );
}
