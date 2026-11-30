import type { Metadata } from "next";
import { site } from "./site";

/** Builds page metadata with the shared title pattern and canonical URL. */
export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
}): Metadata {
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: opts.path,
      siteName: site.name,
      type: "website",
    },
    robots: opts.noindex || !site.allowIndexing ? { index: false, follow: false } : undefined,
  };
}
