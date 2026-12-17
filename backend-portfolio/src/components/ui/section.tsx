import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";
import { GridTicks } from "./grid-ticks";

interface SectionProps {
  /** Two-digit position, shown before the eyebrow: `01 / Eyebrow`. */
  index?: string;
  eyebrow?: string;
  title: string;
  /** Right-aligned header content, e.g. a "View all" link. */
  action?: ReactNode;
  children: ReactNode;
  id?: string;
  className?: string;
}

/** A bordered, titled block of a page. */
export function Section({ index, eyebrow, title, action, children, id, className }: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("relative border-t border-border py-16 sm:py-20", className)}>
      <GridTicks />
      <Container>
        <header className="mb-8 flex items-end justify-between gap-6">
          <div>
            {eyebrow && <p className="mb-2 font-mono text-xs uppercase tracking-widest text-faint">{index ? `${index} / ${eyebrow}` : eyebrow}</p>}
            <h2 id={headingId} className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h2>
          </div>
          {action}
        </header>
        {children}
      </Container>
    </section>
  );
}
