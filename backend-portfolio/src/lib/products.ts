import { products } from "@/content/products";
import { now } from "@/content/now";
import type { Product } from "@/content/types";
import { PRODUCT_GOAL } from "./constants";
import { isActive } from "./product-status";

export function getProducts(): Product[] {
  return [...products].sort((a, b) => (a.month ?? 99) - (b.month ?? 99));
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** The product `/now` points at, or undefined while nothing is announced. */
export function getCurrentProduct(): Product | undefined {
  const slug = now.currentProductSlug;
  const product = slug ? getProduct(slug) : undefined;
  return product && isActive(product.status) ? product : undefined;
}

export interface LedgerCell {
  /** 1-based position in the challenge. */
  month: number;
  product?: Product;
  /** The first empty cell: what comes next. */
  isNext: boolean;
}

/** One cell per challenge slot. Products without an explicit `month` fill the first free slots in order. */
export function getLedger(): LedgerCell[] {
  const sorted = getProducts();
  const bySlot = new Map<number, Product>();
  for (const p of sorted) if (p.month) bySlot.set(p.month, p);
  const unplaced = sorted.filter((p) => !p.month);
  let nextFound = false;
  return Array.from({ length: PRODUCT_GOAL }, (_, i) => {
    const month = i + 1;
    const product = bySlot.get(month) ?? unplaced.shift();
    const isNext = !product && !nextFound;
    if (isNext) nextFound = true;
    return { month, product, isNext };
  });
}

/** Counts shown under the ledger. `shipped` only includes public products. */
export function getProgress(): { shipped: number; started: number } {
  return {
    shipped: products.filter((p) => p.status === "launched" || p.status === "beta").length,
    started: products.length,
  };
}
