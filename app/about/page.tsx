import { CareerReview } from "@/components/CareerReview";

export const metadata = {
  title: "Quick review",
  alternates: { canonical: "/about" },
};

export default function About() {
  return <CareerReview />;
}
