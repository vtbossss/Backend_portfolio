import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/product-detail";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { TextLink } from "@/components/ui/text-link";
import { pageMetadata } from "@/lib/metadata";
import { getProduct, getProducts } from "@/lib/products";

interface Props {
  params: Promise<{ slug: string }>;
}

// Only slugs from content/products.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({ title: product.name, description: product.tagline, path: `/products/${product.slug}` });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return (
    <>
      <PageHeader eyebrow="Product" title={product.name}>
        <p>{product.tagline}</p>
      </PageHeader>
      <Container className="pb-24">
        <ProductDetail product={product} />
        <p className="mt-16 text-sm"><TextLink href="/products">All products</TextLink></p>
      </Container>
    </>
  );
}
