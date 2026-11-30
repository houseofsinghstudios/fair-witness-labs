import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) {
    // Pre-launch: keep every crawler out.
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/thanks/", "/order/", "/r/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
