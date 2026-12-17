import type { Product } from "@/content/types";
import { EmptyState } from "@/components/ui/empty-state";
import { site } from "@/lib/site";
import { TextLink } from "@/components/ui/text-link";
import { ProductRow } from "./product-row";

export function ProductList({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <EmptyState title="No products yet">
        The first product has not been announced. When it is, it will be listed here with its status, problem and links.
        <span className="mt-3 block">
          <TextLink href={`mailto:${site.email}?subject=Tell%20me%20when%20the%20first%20product%20ships`}>Email me to hear first</TextLink>
          {" · "}
          <TextLink href="/rss.xml">RSS</TextLink>
        </span>
      </EmptyState>
    );
  }
  return <ul className="divide-y divide-border border-y border-border">{products.map((p) => <ProductRow key={p.slug} product={p} />)}</ul>;
}
