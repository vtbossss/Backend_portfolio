import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...nav.map((n) => n.href), ...getProducts().map((p) => `/products/${p.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
