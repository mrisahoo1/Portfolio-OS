import { Gallery } from "@/components/Portfolio";
export const metadata = {
  title: "Engineering projects",
  alternates: { canonical: "/projects" },
};
export default function Projects() {
  return (
    <main>
      <Gallery standalone />
    </main>
  );
}
