import { NextResponse } from "next/server";
import { appendOrder } from "@/lib/orders.server";
import type { Order, OrderLineItem, OrderStatus } from "@/lib/orders";

const STATUSES: OrderStatus[] = [
  "pending_payment",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

function isOrderPayload(x: unknown): x is Omit<Order, "createdAt"> & { createdAt?: string } {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  if (typeof o.id !== "string" || typeof o.customerEmail !== "string") return false;
  if (typeof o.customerName !== "string" || typeof o.shippingAddress !== "string") return false;
  if (typeof o.city !== "string" || typeof o.state !== "string") return false;
  if (typeof o.zip !== "string" || typeof o.country !== "string") return false;
  if (typeof o.subtotal !== "number" || typeof o.shipping !== "number") return false;
  if (typeof o.tax !== "number" || typeof o.total !== "number") return false;
  if (!Array.isArray(o.items)) return false;
  return o.items.every(
    (it: unknown) =>
      it &&
      typeof it === "object" &&
      typeof (it as OrderLineItem).productId === "string" &&
      typeof (it as OrderLineItem).name === "string" &&
      typeof (it as OrderLineItem).quantity === "number" &&
      typeof (it as OrderLineItem).priceEach === "number"
  );
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as unknown;
    if (!isOrderPayload(body)) {
      return NextResponse.json({ error: "Invalid order payload" }, { status: 400 });
    }
    const status: OrderStatus =
      body.status && STATUSES.includes(body.status as OrderStatus)
        ? (body.status as OrderStatus)
        : "paid";

    const order: Order = {
      id: body.id,
      createdAt: body.createdAt ?? new Date().toISOString(),
      status,
      customerEmail: body.customerEmail.trim(),
      customerName: body.customerName.trim(),
      phone: typeof body.phone === "string" ? body.phone.trim() : "",
      shippingAddress: body.shippingAddress.trim(),
      city: body.city.trim(),
      state: body.state.trim(),
      zip: body.zip.trim(),
      country: body.country.trim(),
      items: body.items,
      subtotal: body.subtotal,
      shipping: body.shipping,
      tax: body.tax,
      total: body.total,
    };

    await appendOrder(order);
    return NextResponse.json({ ok: true, id: order.id });
  } catch (e) {
    if (e instanceof Error && e.message === "duplicate_order_id") {
      return NextResponse.json({ error: "Duplicate order id" }, { status: 409 });
    }
    return NextResponse.json({ error: "Could not save order" }, { status: 500 });
  }
}
