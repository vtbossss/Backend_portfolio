import type { Metadata } from "next";
import { ProductList } from "@/components/products/product-list";
import { ProductLedger } from "@/components/products/product-ledger";
import { Accent } from "@/components/ui/accent";
import { Container } from "@/components/ui/container";
import { PageEnd } from "@/components/ui/page-end";
import { PageHeader } from "@/components/ui/page-header";
import { now } from "@/content/now";
import { formatMonth } from "@/lib/format";
import { PRODUCT_GOAL } from "@/lib/constants";
import { pageMetadata } from "@/lib/metadata";
import { getProducts } from "@/lib/products";
import { statusMeta, statusOrder } from "@/lib/product-status";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description: `${PRODUCT_GOAL} software products in ${PRODUCT_GOAL} months: what I'm building, what shipped, and what didn't work.`,
  path: "/products",
});

export default function ProductsPage() {
  const products = getProducts();
  return (
    <>
      <PageHeader eyebrow="Products" title={<>{PRODUCT_GOAL} products, <Accent>one a month.</Accent></>}>
        <p>
          A twelve-month challenge to find real problems, build usable software, launch it, and try to earn from it.
          Products that stall stay on this page with a note on why.
        </p>
      </PageHeader>
      <Container className="pb-24">
        <ProductLedger className="max-w-xl" />
        <p className="mb-12 mt-1 font-mono text-xs text-faint">Updated {formatMonth(now.updatedOn)}</p>
        <ProductList products={products} />
        <details className="mt-10 text-sm text-muted">
          <summary className="cursor-pointer select-none hover:text-fg">What the statuses mean</summary>
          <dl className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-[8rem_1fr]">
            {statusOrder.map((s) => (
              <div key={s} className="contents">
                <dt className="font-mono text-xs uppercase tracking-widest text-faint">{statusMeta[s].label}</dt>
                <dd>{statusMeta[s].meaning}</dd>
              </div>
            ))}
          </dl>
        </details>
      </Container>
      <PageEnd href="/experience" title="Engineering" hint="The day job: backend and ML platform work." />
    </>
  );
}
