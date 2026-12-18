import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Repplier's explainer pages are standalone routes, not in the nav.
  const standalone = ["/repplier", "/repplier/privacy", "/repplier/terms"];
  const paths = ["/", ...nav.map((n) => n.href), ...standalone, ...getProducts().map((p) => `/products/${p.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
