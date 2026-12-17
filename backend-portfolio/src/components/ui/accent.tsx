import type { ReactNode } from "react";

/** The one expressive type moment per heading: italic serif in the accent colour. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif text-[1.08em] font-normal italic text-accent">{children}</em>;
}
