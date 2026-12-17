import Link from "next/link";
import { PRODUCT_GOAL } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { getLedger, getProgress } from "@/lib/products";
import { statusMeta } from "@/lib/product-status";

/**
 * The 12-month challenge as a grid, one cell per month. A cell shows a product only if one
 * exists in content, so the ledger can never claim more progress than is real.
 */
export function ProductLedger({ className }: { className?: string }) {
  const cells = getLedger();
  const { shipped, started } = getProgress();
  return (
    <div className={className}>
      <ol
        aria-label={`${PRODUCT_GOAL}-month product ledger`}
        className="grid grid-cols-4 gap-px border border-border bg-border"
      >
        {cells.map(({ month, product, isNext }) => {
          const label = `M${String(month).padStart(2, "0")}`;
          const body = (
            <>
              <span className="font-mono text-[11px] text-faint">{label}</span>
              {product ? (
                <span className="mt-auto flex items-center gap-1.5 text-sm font-medium leading-tight">
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      product.status === "launched" || product.status === "beta" ? "bg-live" : "bg-accent",
                    )}
                  />
                  {product.name}
                  <span className="sr-only">, {statusMeta[product.status].label}</span>
                </span>
              ) : (
                <span className={cn("mt-auto font-mono text-[11px]", isNext ? "text-accent" : "text-faint")}>
                  {isNext ? "Next" : "Empty"}
                </span>
              )}
            </>
          );
          return (
            <li key={month} className={cn("bg-bg", isNext && "ring-1 ring-inset ring-accent")}>
              {product ? (
                <Link href={`/products/${product.slug}`} className="flex aspect-[4/3] flex-col p-2.5 hover:bg-surface">
                  {body}
                </Link>
              ) : (
                <div className="flex aspect-[4/3] flex-col p-2.5">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
      <p className="mt-3 font-mono text-xs text-faint">
        {shipped} of {PRODUCT_GOAL} shipped · {started} started
      </p>
    </div>
  );
}
