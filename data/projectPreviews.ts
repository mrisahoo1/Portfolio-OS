export const projectPreviews: Record<
  string,
  { image: string; label: string; outcome: string; accent: string }
> = {
  "RAG Battle Arena": {
    image: "/work/rag.webp",
    label: "Compare retrieval",
    outcome:
      "Trace retrieved passages across four pipelines and export the comparison as JSON.",
    accent: "#67e8f9",
  },
  "Trailhead · Job Search Engine": {
    image: "/work/job.webp",
    label: "Find your next role",
    outcome:
      "Go from job discovery to resume fit, tailored drafts and an organized application pipeline.",
    accent: "#a5b4fc",
  },
  RupeeLens: {
    image: "/work/rupeelens.webp",
    label: "Explore monthly spending",
    outcome:
      "Trace category totals to individual purchases in the guest dashboard.",
    accent: "#6ee7b7",
  },
  "BBPS Alumni Portal": {
    image: "/images/alumni.jpg",
    label: "Connect a community",
    outcome:
      "A shared space for alumni connections, events, mentorship and career opportunities.",
    accent: "#fcd34d",
  },
};
