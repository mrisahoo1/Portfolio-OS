import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/experience", "/about", "/contact"].map(path => ({
    url: `https://portfolio-os-orpin.vercel.app${path}`,
    changeFrequency: "monthly",
    priority: path ? 0.8 : 1,
  }));
}
