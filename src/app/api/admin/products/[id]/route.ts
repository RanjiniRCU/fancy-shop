import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/admin-session.server";
import { loadProducts, saveProducts } from "@/lib/catalog.server";
import type { Product } from "@/lib/types";

export const dynamic = "force-dynamic";

function revalidateCatalog(id: string) {
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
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

  const products = await loadProducts();
  const idx = products.findIndex((p) => p.id === params.id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const cur = products[idx];
  const updated: Product = {
    ...cur,
    name: typeof body.name === "string" ? body.name.trim() : cur.name,
    description: typeof body.description === "string" ? body.description.trim() : cur.description,
    price: typeof body.price === "number" && Number.isFinite(body.price) ? Math.round(body.price) : cur.price,
    originalPrice:
      body.originalPrice === undefined
        ? cur.originalPrice
        : typeof body.originalPrice === "number" && Number.isFinite(body.originalPrice)
          ? Math.round(body.originalPrice)
          : undefined,
    category: typeof body.category === "string" ? body.category.trim() : cur.category,
    image: typeof body.image === "string" ? body.image.trim() : cur.image,
    rating: typeof body.rating === "number" && body.rating >= 0 && body.rating <= 5 ? body.rating : cur.rating,
    reviewCount:
      typeof body.reviewCount === "number" && body.reviewCount >= 0
        ? Math.round(body.reviewCount)
        : cur.reviewCount,
    badge:
      body.badge === undefined
        ? cur.badge
        : typeof body.badge === "string" && body.badge.trim()
          ? body.badge.trim()
          : undefined,
    inStock: typeof body.inStock === "boolean" ? body.inStock : cur.inStock,
  };

  products[idx] = updated;
  await saveProducts(products);
  revalidateCatalog(params.id);
  return NextResponse.json(updated);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const token = cookies().get(ADMIN_COOKIE)?.value;
  if (!verifyAdminToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const products = await loadProducts();
  const next = products.filter((p) => p.id !== params.id);
  if (next.length === products.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  await saveProducts(next);
  revalidateCatalog(params.id);
  return NextResponse.json({ ok: true });
}
