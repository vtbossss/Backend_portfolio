import type { Metadata } from "next";
import { site } from "./site";

interface PageMeta {
  title: string;
  description: string;
  /** Path starting with `/`, used for canonical and OG URL. */
  path: string;
}

/** Per-page metadata. The root layout supplies the title template and OG image. */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    title: site.title,
    description: site.description,
    url: "/",
  },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
  twitter: { card: "summary_large_image" },
};
