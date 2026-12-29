import { Nano } from "@/components/Nano";
import Link from "next/link";
export const metadata = {
  title: "Nano EPL 2019 · Healistic H1",
  alternates: { canonical: "/nano-epl" },
};
export default function Award() {
  return (
    <main style={{ paddingTop: 80 }}>
      <Nano />
      <div style={{ padding: "2em var(--edge)" }}>
        <Link href="/#university">← Back to NIIT University</Link>
      </div>
    </main>
  );
}
