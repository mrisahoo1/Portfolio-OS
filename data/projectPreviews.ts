export const projectPreviews: Record<
  string,
  { image: string; label: string; outcome: string; accent: string }
> = {
  "RAG Battle Arena": {
    image: "/images/rag-arena.jpg",
    label: "Compare retrieval",
    outcome:
      "Compare four retrieval approaches on the same question, with evidence, latency and cost side by side.",
    accent: "#67e8f9",
  },
  "Job Search Engine": {
    image: "/images/job-search.jpg",
    label: "Find your next role",
    outcome:
      "Go from job discovery to resume fit, tailored drafts and an organized application pipeline.",
    accent: "#a5b4fc",
  },
  "BBPS Alumni Portal": {
    image: "/images/alumni.jpg",
    label: "Connect a community",
    outcome:
      "A shared space for alumni connections, events, mentorship and career opportunities.",
    accent: "#fcd34d",
  },
};
