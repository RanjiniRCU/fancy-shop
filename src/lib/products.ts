/**
 * Catalog helpers (no bundled JSON — catalog is read from disk via `loadProducts` or `/api/catalog/products`).
 */
export type { Product } from "./types";
export { CATEGORY_ORDER, computeCategories, getProductById, getProductsByCategory } from "./catalog-meta";
