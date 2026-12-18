import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { isExternalUrl } from "@/lib/url";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

const style = "underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-fg";

/** Inline link. Internal paths use next/link; absolute URLs open in a new tab. */
export function TextLink({ href, children, className }: TextLinkProps) {
  if (isExternalUrl(href)) {
    return (
      <a href={href} className={cn(style, className)} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cn(style, className)}>
      {children}
    </Link>
  );
}
