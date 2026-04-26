import type { Product } from "./types";

/** Stable order for filters / home (not JSON insertion order). */
export const CATEGORY_ORDER = [
  "Bangles",
  "Neck chains",
  "Bracelets",
  "Earrings",
  "Rings",
  "Keychains",
  "Bags",
  "Watches",
  "Hair clips & bands",
  "Perfume",
  "Makeup",
] as const;

export function computeCategories(products: Pick<Product, "category">[]): string[] {
  const present = new Set(products.map((p) => p.category));
  return CATEGORY_ORDER.filter((c) => present.has(c));
}

export function getProductById(id: string, products: Product[]): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string, products: Product[]): Product[] {
  return products.filter((p) => p.category === category);
}
