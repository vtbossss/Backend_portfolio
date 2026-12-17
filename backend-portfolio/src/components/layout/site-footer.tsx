import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-10 text-sm text-muted print:hidden">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-fg">{site.name}</p>
          <p>
            {site.role} at {site.company} · {site.location}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 items-center hover:text-fg sm:min-h-0 sm:py-1">
              {item.label}
            </Link>
          ))}
          <TextLink href={site.links.github} className="inline-flex min-h-11 items-center no-underline sm:min-h-0 sm:py-1">GitHub</TextLink>
          <TextLink href={site.links.linkedin} className="inline-flex min-h-11 items-center no-underline sm:min-h-0 sm:py-1">LinkedIn</TextLink>
          <a href="/rss.xml" className="inline-flex min-h-11 items-center hover:text-fg sm:min-h-0 sm:py-1">RSS</a>
          <a href="#" className="inline-flex min-h-11 items-center hover:text-fg sm:min-h-0 sm:py-1">Back to top ↑</a>
        </nav>
      </Container>
    </footer>
  );
}
