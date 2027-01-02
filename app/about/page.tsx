import { CareerReview } from "@/components/CareerReview";

export const metadata = {
  title: "Academic profile",
  alternates: { canonical: "/about" },
};

export default function About() {
  return <CareerReview />;
}
