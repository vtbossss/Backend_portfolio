import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { PageEnd } from "@/components/ui/page-end";
import { StatusBadge } from "@/components/ui/status-badge";
import { now } from "@/content/now";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getCurrentProduct } from "@/lib/products";

export const metadata: Metadata = pageMetadata({
  title: "Now",
  description: "What I'm building and learning right now.",
  path: "/now",
});

function Block({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className="py-8">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">{title}</h2>
      <ul className="list-disc space-y-2 pl-5 marker:text-faint">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </section>
  );
}

export default function NowPage() {
  const product = getCurrentProduct();
  return (
    <>
      <PageHeader eyebrow="Now" title="What I'm up to.">
        <p>Last updated {formatDate(now.updatedOn)}. Reviewed monthly.</p>
      </PageHeader>
      <Container className="pb-24">
        <div className="divide-y divide-border border-y border-border">
          <section className="py-8">
            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-faint">Building</h2>
            {product ? (
              <>
                <p className="mb-2 flex items-center gap-3 text-lg font-medium">
                  <Link href={`/products/${product.slug}`} className="underline underline-offset-4">{product.name}</Link>
                  <StatusBadge status={product.status} />
                </p>
                <p className="text-muted">{product.tagline}</p>
              </>
            ) : (
              <p className="max-w-xl text-muted">{now.placeholder}</p>
            )}
          </section>
          <Block title="Learning" items={now.learning} />
          <Block title="At work" items={now.atWork} />
        </div>
      </Container>
      <PageEnd href="/products" title="Products" hint="Everything in the 12-month challenge." />
    </>
  );
}
