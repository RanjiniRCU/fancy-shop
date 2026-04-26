import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-session.server";
import { loadProducts, saveProducts } from "@/lib/catalog.server";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

function revalidateCatalog(newId?: string) {
  revalidatePath("/");
  revalidatePath("/products");
  if (newId) revalidatePath(`/products/${newId}`);
}

function nextId(products: Product[]): string {
  const max = products.reduce((m, p) => {
    const n = parseInt(p.id, 10);
    return Number.isFinite(n) ? Math.max(m, n) : m;
  }, 0);
  return String(max + 1);
}

export async function GET() {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const products = await loadProducts();
  return NextResponse.json(products);
}

export async function POST(req: Request) {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Partial<Product>;
  try {
    body = (await req.json()) as Partial<Product>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const description = typeof body.description === "string" ? body.description.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "";
  const image = typeof body.image === "string" ? body.image.trim() : "";
  if (!name || !description || !category || !image) {
    return NextResponse.json({ error: "name, description, category, and image are required" }, { status: 400 });
  }
  const price = typeof body.price === "number" && Number.isFinite(body.price) ? Math.round(body.price) : NaN;
  if (!Number.isFinite(price) || price < 0) {
    return NextResponse.json({ error: "Invalid price" }, { status: 400 });
  }

  const products = await loadProducts();
  const product: Product = {
    id: nextId(products),
    name,
    description,
    price,
    originalPrice:
      typeof body.originalPrice === "number" && Number.isFinite(body.originalPrice)
        ? Math.round(body.originalPrice)
        : undefined,
    category,
    image,
    rating: typeof body.rating === "number" && body.rating >= 0 && body.rating <= 5 ? body.rating : 4.5,
    reviewCount:
      typeof body.reviewCount === "number" && body.reviewCount >= 0 ? Math.round(body.reviewCount) : 0,
    badge: typeof body.badge === "string" && body.badge.trim() ? body.badge.trim() : undefined,
    inStock: typeof body.inStock === "boolean" ? body.inStock : true,
  };

  products.push(product);
  await saveProducts(products);
  revalidateCatalog(product.id);
  return NextResponse.json(product, { status: 201 });
}
