import Link from "next/link";
import { now } from "@/content/now";
import { getCurrentProduct } from "@/lib/products";
import { formatMonth } from "@/lib/format";
import { Section } from "@/components/ui/section";
import { StatusBadge } from "@/components/ui/status-badge";
import { TextLink } from "@/components/ui/text-link";

/** Home-page section driven entirely by `content/now.ts` and `content/products.ts`. */
export function CurrentlyBuilding() {
  const product = getCurrentProduct();
  return (
    <Section
      id="building"
      index="01"
      eyebrow="Currently building"
      title={product ? product.name : "Next product: to be announced"}
      action={<TextLink href="/now" className="hidden text-sm sm:inline">Now page</TextLink>}
    >
      {product ? (
        <div className="max-w-2xl">
          <div className="mb-4"><StatusBadge status={product.status} /></div>
          <p className="text-lg text-pretty">{product.tagline}</p>
          <p className="mt-3 text-muted text-pretty">{product.problem}</p>
          <p className="mt-6 text-sm">
            <Link href={`/products/${product.slug}`} className="underline underline-offset-4">Read more</Link>
          </p>
        </div>
      ) : (
        <p className="max-w-xl text-lg text-muted text-pretty">{now.placeholder}</p>
      )}
      <p className="mt-8 font-mono text-xs text-faint">Updated {formatMonth(now.updatedOn)}</p>
    </Section>
  );
}
