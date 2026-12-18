import Link from "next/link";
import { Container } from "@/components/ui/container";

const links = [
  { href: "/repplier", label: "Overview" },
  { href: "/repplier/privacy", label: "Privacy Policy" },
  { href: "/repplier/terms", label: "Terms" },
];

/** Shared frame for the public Repplier pages: a small sub-nav on top, legal links at the bottom. */
export default function RepplierLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="border-b border-border">
        <Container className="flex h-12 items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-faint">Repplier</p>
          <nav aria-label="Repplier" className="flex gap-1 text-sm">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center px-2 text-muted hover:text-fg sm:min-h-0 sm:py-1">
                {l.label}
              </Link>
            ))}
          </nav>
        </Container>
      </div>
      {children}
      <div className="border-t border-border py-8">
        <Container className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <p>Repplier is an independent product. Not affiliated with Google.</p>
          <p className="flex gap-5">
            <Link href="/repplier/privacy" className="inline-flex min-h-11 items-center hover:text-fg sm:min-h-0">Privacy Policy</Link>
            <Link href="/repplier/terms" className="inline-flex min-h-11 items-center hover:text-fg sm:min-h-0">Terms</Link>
          </p>
        </Container>
      </div>
    </>
  );
}
