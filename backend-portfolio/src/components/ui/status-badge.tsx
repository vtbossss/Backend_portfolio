import type { ProductStatus } from "@/content/types";
import { statusMeta } from "@/lib/product-status";
import { cn } from "@/lib/cn";

/** Status pill. Dot colour carries meaning, but the label is always present as text. */
export function StatusBadge({ status }: { status: ProductStatus }) {
  const { label, active } = statusMeta[status];
  const live = status === "launched" || status === "beta";
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted">
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          live ? "bg-live" : active ? "bg-accent pulse-dot" : "bg-faint",
        )}
      />
      {label}
    </span>
  );
}
