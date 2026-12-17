import Link from "next/link";
import type { Product } from "@/content/types";
import { Spotlight } from "@/components/ui/spotlight";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag-list";

/** One product in the directory: a full-width row, not a card. */
export function ProductRow({ product }: { product: Product }) {
  return (
    <li>
      <Spotlight>
        <Link href={`/products/${product.slug}`} className="group grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              {product.month && (
                <span className="font-mono text-xs text-faint">M{String(product.month).padStart(2, "0")}</span>
              )}
              <h2 className="text-lg font-medium group-hover:underline group-hover:underline-offset-4">{product.name}</h2>
            </div>
            <p className="mt-1 max-w-xl text-muted">{product.tagline}</p>
            {product.stack && (
              <div className="mt-3">
                <TagList items={product.stack} label={`${product.name} technologies`} />
              </div>
            )}
          </div>
          <div className="sm:pt-1">
            <StatusBadge status={product.status} />
          </div>
        </Link>
      </Spotlight>
    </li>
  );
}
