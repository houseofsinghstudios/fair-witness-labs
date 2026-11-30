import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const paths = [
  "/", "/free-check", "/pricing", "/how-it-works", "/demand-letter", "/agencies",
  "/about", "/faq", "/contact", "/privacy", "/terms", "/disclaimer", "/accessibility", "/verify",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
