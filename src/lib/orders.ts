import type { Product } from "./types";

/** Order lifecycle for the owner dashboard (demo store). */
export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderLineItem {
  productId: string;
  name: string;
  quantity: number;
  priceEach: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  customerEmail: string;
  customerName: string;
  phone: string;
  shippingAddress: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  items: OrderLineItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending_payment: "Pending payment",
  paid: "Paid",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export function buildOrderLines(
  items: { product: Product; quantity: number }[]
): OrderLineItem[] {
  return items.map(({ product, quantity }) => ({
    productId: product.id,
    name: product.name,
    quantity,
    priceEach: product.price,
  }));
}
