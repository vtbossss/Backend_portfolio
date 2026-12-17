"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Wrapper that lights up under the cursor. The gradient itself is the `.spotlight` rule in globals.css. */
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  function track(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }
  return (
    <div onPointerMove={track} className={cn("spotlight", className)}>
      {children}
    </div>
  );
}
