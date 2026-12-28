import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { site } from "@/data/journey";
import { Header } from "@/components/Header";
const title = "Mrityunjay Sahoo — A Journey Through Curiosity";
const description =
  "Machine Learning Engineer working on data systems and intelligent agents. Explore production RAG for industrial and regulatory search at Volkswagen, independent projects and research.";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s · Mrityunjay Sahoo" },
  description,
  openGraph: { title, description, images: ["/images/journey.jpg"] },
  icons: { icon: "/favicon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <div id="content" tabIndex={-1}>
          {children}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Mrityunjay Sahoo",
              jobTitle: "Machine Learning Engineer",
              url: site,
              sameAs: [
                "https://github.com/mrisahoo1",
                "https://www.linkedin.com/in/mrityunjay-sahoo-b8b543190",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
