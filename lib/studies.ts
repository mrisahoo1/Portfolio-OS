export type Study = {
  slug: string;
  title: string;
  topic: string;
  question: string;
  alt: string;
  abstract: string;
  method: string;
  evidence: string;
  next: string;
  tools: string;
  source?: { url: string; label: string };
  document: string;
  pdfUrl: string;
  archiveUrl?: string;
};

// Add only approved, publicly accessible URLs after checking the final files.
export const studies: Study[] = [
  {
    slug: "productivity-learning",
    title: "The productivity–learning paradox",
    topic: "AI and education",
    question:
      "If an AI assistant disappears tomorrow, what can its user still do?",
    alt: "A student working alongside a translucent tutor under a warm desk lamp.",
    abstract:
      "An assistant can help me finish a problem today. How would I know if it helped me solve a different problem tomorrow? I started with a narrower question about the MathDial tutoring dataset. If the same maths problem appears in two conversations, a model could encounter it during training and again during evaluation. I counted the problems as well as the conversations to see how much that distinction matters.",
    method:
      "I grouped the test dialogues by question ID, compared those IDs with the training set and counted the conversations attached to each group. I used AI assistance in the analysis.",
    evidence:
      "Of 394 distinct test questions, 318 also appear in training. That leaves 76 test-only questions across 241 dialogues. Reporting this subset separately would help distinguish a new conversation from a new problem.",
    next: "Question overlap cannot establish pretraining contamination. The dataset audit is complete. I would next compare model performance on the two subsets, then test whether people can transfer what they learned to an unfamiliar problem without assistance. Both experiments are proposals.",
    tools: "Dataset auditing, split design, learning evaluation",
    source: {
      url: "https://github.com/eth-nlped/mathdial",
      label: "MathDial dataset and documentation",
    },
    document: "01_Productivity_Learning_Paradox.pdf",
    pdfUrl: "/studies/01_Productivity_Learning_Paradox.pdf",
    archiveUrl: "/studies/MathDial_Reproducibility.zip",
  },
  {
    slug: "humanoid-perception",
    title: "When humanoids misunderstand the physical world",
    topic: "Multimodal perception",
    question:
      "How much evidence should a robot need before selecting an object?",
    alt: "A humanoid surveys two white mugs and a blue tray on a crowded workbench.",
    abstract:
      "“Pick up the mug by the blue tray” sounds precise until a second mug comes into view. I looked at how robots connect language to objects in clutter and what happens when the best two candidates look almost equally plausible. I’m interested in the moment a system should pause and ask a question, particularly when grabbing the wrong object would be expensive.",
    method:
      "I compared published results on visual grounding and grasping. For a proposed detector test, I would vary clutter and occlusion, compare the highest score with its margin over the runner-up, and record both wrong selections and requests for clarification.",
    evidence:
      "My review records declines of 21.2 and 22.9 percentage points on OCID-Ref. In published CROG simulations, the system completed 31 of 50 trials in isolation and 21 of 50 in clutter. These are results from prior work.",
    next: "A model’s top score can be high while another object scores nearly as well. I would evaluate selective prediction by measuring error at different rates of acting without clarification. My detector experiment is a proposal. I have not tested a physical robot.",
    tools: "Visual grounding, selective prediction, cost sensitivity",
    source: {
      url: "https://proceedings.mlr.press/v229/tziafas23a.html",
      label: "CROG study by Tziafas and colleagues",
    },
    document: "02_Humanoid_Perception.pdf",
    pdfUrl: "/studies/02_Humanoid_Perception.pdf",
  },
  {
    slug: "quick-commerce",
    title: "Quick commerce and neighbourhood retail",
    topic: "Retail and economic resilience",
    question:
      "What happens to neighbourhood retailers when groceries arrive in ten minutes?",
    alt: "A fruit seller arranges oranges as a delivery rider passes through the market.",
    abstract:
      "A delivery network can open hundreds of stores while a neighbourhood fruit seller’s income rises, falls or stays the same. I wanted to understand what the headline numbers tell us about that seller. I compared network expansion with a simple sales model, then considered how changing customer habits, the short life of fresh produce and access to digital tools could affect individual merchants.",
    method:
      "I combined reported store counts for three networks by financial year. I then varied market growth and the share retained by neighbourhood sellers to isolate the assumptions behind a fall in absolute sales.",
    evidence:
      "The combined reported count rose from 1,386 stores in FY24 to 3,351 in FY25 and 4,525 in FY26. That is 226.5% growth over the period. Store counts measure network expansion. They cannot tell us which purchases moved away from a particular stall.",
    next: "I would follow comparable vendors over time, tracking purchases, spoilage, margins and changes in customer traffic alongside interviews about digital access. This independent investigation offers no commercial validation for FruitLocal.",
    tools: "Comparative analysis, scenario modelling, field study design",
    document: "03_Quick_Commerce_and_Neighbourhood_Retail.pdf",
    pdfUrl: "/studies/03_Quick_Commerce_and_Neighbourhood_Retail.pdf",
  },
];
