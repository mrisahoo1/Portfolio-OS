import { studies } from "./studies";
export const editions = [
  ...studies.map(({ slug, title, pdfUrl, archiveUrl, question }) => ({
    slug,
    title,
    pdf: pdfUrl,
    archive: archiveUrl,
    question,
    summary: "/research/" + slug,
  })),
  {
    slug: "fruitlocal",
    title: "FruitLocal and the last available pack",
    pdf: "/studies/04_FruitLocal_Project.pdf",
    summary: "/projects/fruitlocal",
    archive: undefined,
    question:
      "How much stock can a neighbourhood marketplace promise to two customers?",
  },
];
