import "server-only";

import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { Product } from "./types";

const PRODUCTS_PATH = path.join(process.cwd(), "data", "products.json");

export async function loadProducts(): Promise<Product[]> {
  const raw = await readFile(PRODUCTS_PATH, "utf8");
  return JSON.parse(raw) as Product[];
}

export async function saveProducts(products: Product[]): Promise<void> {
  await writeFile(PRODUCTS_PATH, `${JSON.stringify(products, null, 2)}\n`, "utf8");
}
