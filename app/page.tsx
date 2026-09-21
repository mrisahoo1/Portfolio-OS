import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { jsonLdPerson } from "@/data/profile";

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }} />
    <Hero />
    <section aria-label="Selected results" className="container-premium grid gap-5 border-y border-white/10 py-7 sm:grid-cols-3">
      {[["80%+", "less time spent finding documents", "Volkswagen Digital Library"], ["20%", "less manual data collection", "ESG automation"], ["15%", "better retrieval relevance", "Legal document search"]].map(([value, result, source]) => <div key={value}><p className="text-3xl font-semibold text-cyan-200">{value}</p><p className="mt-2 text-slate-200">{result}</p><p className="mt-1 text-sm text-slate-400">{source}</p></div>)}
    </section>
    <ProjectGallery compact />
    <section className="container-premium grid gap-6 py-12 sm:grid-cols-2">
      <div><h2 className="text-2xl font-semibold text-white">Looking for my background?</h2><p className="mt-3 leading-7 text-slate-300">Explore my work at SnapWork, Latent Bridge, Volkswagen, and Mercer Mettl.</p><Link href="/experience" className="mt-4 inline-block text-cyan-200">View experience →</Link></div>
      <div><h2 className="text-2xl font-semibold text-white">Let’s work together.</h2><p className="mt-3 leading-7 text-slate-300">I’m interested in AI engineering roles and teams building useful AI products.</p><Link href="/contact" className="mt-4 inline-block text-cyan-200">Get in touch →</Link></div>
    </section>
  </>;
}
