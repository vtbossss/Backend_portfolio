import type { ReactNode } from "react";

/** Used wherever a content list is empty. Explains what will appear and why it is empty. */
export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-border-strong px-6 py-12 text-center">
      <p className="font-medium">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted text-pretty">{children}</p>
    </div>
  );
}
