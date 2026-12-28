import { routes, site } from "@/data/journey";
import { editions } from "@/lib/editions";
export default function sitemap() {
  return [...routes, ...editions.map((e) => "read/" + e.slug)].map((path) => ({
    url: site + "/" + path,
  }));
}
