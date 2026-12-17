import Link from "next/link";
import { Container } from "./container";

interface PageEndProps {
  href: string;
  /** Destination page name, e.g. "Projects". */
  title: string;
  /** One line on why to go there. */
  hint: string;
}

/** The single "what next" link at the foot of a page. */
export function PageEnd({ href, title, hint }: PageEndProps) {
  return (
    <nav aria-label="Next page" className="border-t border-border print:hidden">
      <Container>
        <Link href={href} className="group flex items-center justify-between gap-6 py-10 sm:py-14">
          <span>
            <span className="block font-mono text-xs uppercase tracking-widest text-faint">Next</span>
            <span className="mt-1 block text-2xl font-semibold tracking-tight sm:text-3xl">{title}</span>
            <span className="mt-1 block text-muted">{hint}</span>
          </span>
          <span aria-hidden className="text-2xl text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent">→</span>
        </Link>
      </Container>
    </nav>
  );
}
