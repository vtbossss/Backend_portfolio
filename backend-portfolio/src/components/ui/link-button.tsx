import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  /** Opens in a new tab with safe rel attributes when true. */
  external?: boolean;
}

const base =
  "inline-flex h-11 items-center gap-2 rounded-md px-4 text-sm font-medium transition-colors";
const variants = {
  primary: "bg-fg text-bg hover:opacity-85",
  secondary: "border border-border-strong text-fg hover:bg-surface",
};

/** The only button style in the site. Always a link, since nothing here submits state. */
export function LinkButton({ href, children, variant = "primary", external }: LinkButtonProps) {
  const className = cn(base, variants[variant]);
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
