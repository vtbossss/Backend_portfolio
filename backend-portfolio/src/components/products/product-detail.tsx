import Image from "next/image";
import type { Product } from "@/content/types";
import { formatDate, formatMonth } from "@/lib/format";
import { isExternalUrl } from "@/lib/url";
import { LinkButton } from "@/components/ui/link-button";
import { StatusBadge } from "@/components/ui/status-badge";
import { TagList } from "@/components/ui/tag-list";

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-4 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-8">
      <dt className="font-mono text-xs uppercase tracking-widest text-faint">{label}</dt>
      <dd className="mt-1 text-muted sm:mt-0">{children}</dd>
    </div>
  );
}

/** Body of `/products/[slug]`. Every optional field renders only when present. */
export function ProductDetail({ product }: { product: Product }) {
  // Before a product is usable, its link is an explainer page, not "the product".
  const isPublic = product.status === "beta" || product.status === "launched";
  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status={product.status} />
        {product.launchDate && <span className="font-mono text-xs text-faint">Launched {formatMonth(product.launchDate)}</span>}
        {product.url && (
          <LinkButton href={product.url} external={isExternalUrl(product.url)}>
            {isPublic ? "Visit product" : "Learn more"}
          </LinkButton>
        )}
        {product.repoUrl && <LinkButton href={product.repoUrl} variant="secondary" external>Source</LinkButton>}
      </div>

      <dl className="divide-y divide-border border-y border-border">
        <Fact label="Problem">{product.problem}</Fact>
        <Fact label="Audience">{product.audience}</Fact>
        <Fact label="About">{product.description}</Fact>
        {product.pricing && <Fact label="Pricing">{product.pricing}</Fact>}
        {product.stack && <Fact label="Built with"><TagList items={product.stack} label="Technologies" /></Fact>}
        {product.traction?.map((t) => (
          <Fact key={t.label} label={t.label}>
            {t.value} <span className="font-mono text-xs text-faint">(verified {formatDate(t.verifiedOn)})</span>
          </Fact>
        ))}
        {product.lessons && <Fact label="Lessons">{product.lessons}</Fact>}
      </dl>

      {product.screenshots && product.screenshots.length > 0 && (
        <section aria-label="Screenshots" className="grid gap-4 sm:grid-cols-2">
          {product.screenshots.map((s) => (
            <Image key={s.src} src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 640px) 50vw, 100vw" className="rounded-md border border-border" />
          ))}
        </section>
      )}

      {product.changelog && product.changelog.length > 0 && (
        <section aria-labelledby="changelog">
          <h2 id="changelog" className="mb-4 text-xl font-semibold tracking-tight">Changelog</h2>
          <ol className="space-y-6 border-l border-border pl-6">
            {[...product.changelog].sort((a, b) => b.date.localeCompare(a.date)).map((c) => (
              <li key={`${c.date}-${c.title}`}>
                <p className="font-mono text-xs text-faint">{formatDate(c.date)}</p>
                <p className="font-medium">{c.title}</p>
                {c.body && <p className="text-muted">{c.body}</p>}
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
