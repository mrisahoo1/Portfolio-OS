import { AskPortfolio } from "@/components/AskPortfolio";
import { Contact } from "@/components/Contact";
import { DemoLab } from "@/components/DemoLab";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { NavigationProvider } from "@/components/NavigationContext";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HumanLayer } from "@/components/HumanLayer";
import { ImpactMetrics } from "@/components/ImpactMetrics";
import { Leadership } from "@/components/Leadership";
import { Navbar } from "@/components/Navbar";
import { PortfolioOS } from "@/components/PortfolioOS";
import { ProofDeck } from "@/components/ProofDeck";
import { SectionRail } from "@/components/SectionRail";
import { TechStack } from "@/components/TechStack";
import { WorkTimeline } from "@/components/WorkTimeline";
import { jsonLdPerson } from "@/data/profile";

export default function Home() {
  return (
    <NavigationProvider>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdPerson) }}
      />
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-lg bg-cyan-200 p-3 text-slate-950 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <SectionRail />
      <ProofDeck />
      <main id="main" tabIndex={-1}>
        <Hero />
        <PortfolioOS />

        <DemoLab />
        <FeaturedProjects />
        <WorkTimeline />
        <TechStack />
        <ImpactMetrics />
        <Leadership />
        <HumanLayer />

        <AskPortfolio />
        <Contact />
      </main>
      <Footer />
    </NavigationProvider>
  );
}
