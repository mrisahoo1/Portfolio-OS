import { CareerReview } from "@/components/CareerReview";

export const metadata = {
  title: "Curriculum vitae",
  alternates: { canonical: "/cv" },
};

export default function CV() {
  return <CareerReview printable />;
}
