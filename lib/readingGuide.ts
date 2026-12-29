export const readingGuide: Record<
  string,
  {
    approach: string;
    observation: string;
    boundary: string;
    page: number;
    action: string;
    figure: string;
  }
> = {
  "productivity-learning": {
    approach: "AI-assisted dataset audit",
    observation:
      "I found that 318 of 394 distinct MathDial test questions also appeared in training.",
    boundary:
      "This measures question overlap. It leaves open whether students learn more with a tutor.",
    page: 8,
    action: "See how I counted questions",
    figure: "productivity-learning-5",
  },
  "humanoid-perception": {
    approach: "Literature review and proposed experiment",
    observation:
      "In published CROG simulations, grasps succeeded in 31 of 50 trials in isolation and 21 of 50 in clutter.",
    boundary:
      "I reviewed the published results and designed a test for when to ask for clarification. I haven’t run robot trials.",
    page: 5,
    action: "Compare the clutter conditions",
    figure: "humanoid-perception-3",
  },
  "quick-commerce": {
    approach: "Market data and scenario analysis",
    observation:
      "I combined three networks’ disclosures. Their reported store count grew from 1,386 in FY24 to 4,525 in FY26.",
    boundary:
      "Store counts track expansion. They can’t establish a loss in sales for a neighbourhood vendor.",
    page: 3,
    action: "Inspect the store counts",
    figure: "quick-commerce-1",
  },
  fruitlocal: {
    approach: "Software prototype",
    observation:
      "Two shoppers reach checkout for the same pack. I designed a reservation flow to decide how many units the seller can promise.",
    boundary: "Payments and refunds are simulated. No merchant pilot has run.",
    page: 1,
    action: "Follow the reservation flow",
    figure: "fruitlocal-1",
  },
};
