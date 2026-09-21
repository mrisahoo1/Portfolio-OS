import { AskPortfolioChat } from "@/components/AskPortfolioChat";
import { SectionHeader } from "@/components/SectionHeader";

export function AskPortfolio() {
  return (
    <section id="ask" className="container-premium py-24">
      <SectionHeader
        eyebrow="Questions"
        title="Want to know more about my work?"
        description="Choose a question or ask about my projects and experience. Answers use curated portfolio information."
        align="center"
      />
      <div className="mx-auto max-w-5xl">
        <AskPortfolioChat />
      </div>
    </section>
  );
}
