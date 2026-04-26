import { NextResponse } from "next/server";
import { loadProducts } from "@/lib/catalog.server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await loadProducts();
    return NextResponse.json(products);
  } catch {
    return NextResponse.json({ error: "Failed to load catalog" }, { status: 500 });
  }
}
