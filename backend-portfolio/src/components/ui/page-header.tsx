import type { ReactNode } from "react";
import { Container } from "./container";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}

/** Top-of-page title block for every non-home route. Renders the page's single h1. */
export function PageHeader({ eyebrow, title, children }: PageHeaderProps) {
  return (
    <header className="pb-12 pt-16 sm:pb-16 sm:pt-24">
      <Container>
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-muted text-pretty">{children}</div>}
      </Container>
    </header>
  );
}
