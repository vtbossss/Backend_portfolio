import { getProducts } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

interface Item {
  title: string;
  link: string;
  date: string;
  description: string;
}

/** Build-in-public feed: product launches and changelog entries, newest first. Empty until products exist. */
export function GET() {
  const items: Item[] = getProducts()
    .flatMap((p): Item[] => [
      ...(p.launchDate
        ? [{ title: `${p.name} launched`, link: `/products/${p.slug}`, date: p.launchDate, description: p.tagline }]
        : []),
      ...(p.changelog ?? []).map((c) => ({
        title: `${p.name}: ${c.title}`,
        link: `/products/${p.slug}`,
        date: c.date,
        description: c.body ?? c.title,
      })),
    ])
    .sort((a, b) => b.date.localeCompare(a.date));

  const body = items
    .map(
      (i) => `    <item>
      <title>${escape(i.title)}</title>
      <link>${site.url}${i.link}</link>
      <guid>${site.url}${i.link}#${i.date}-${escape(i.title)}</guid>
      <pubDate>${new Date(`${i.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(i.description)}</description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(site.name)}: products</title>
    <link>${site.url}/products</link>
    <description>Launches and updates from the 12-month product challenge.</description>
${body}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
