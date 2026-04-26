import "server-only";

import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { Order, OrderStatus } from "./orders";

const ORDERS_PATH = path.join(process.cwd(), "data", "orders.json");

let writeChain: Promise<unknown> = Promise.resolve();

function serializeWrites<T>(fn: () => Promise<T>): Promise<T> {
  const run = writeChain.then(fn, fn);
  writeChain = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

export async function loadOrders(): Promise<Order[]> {
  try {
    const raw = await readFile(ORDERS_PATH, "utf8");
    const data = JSON.parse(raw) as unknown;
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function appendOrder(order: Order): Promise<void> {
  await serializeWrites(async () => {
    const orders = await loadOrders();
    if (orders.some((o) => o.id === order.id)) {
      throw new Error("duplicate_order_id");
    }
    orders.unshift(order);
    await writeFile(ORDERS_PATH, `${JSON.stringify(orders, null, 2)}\n`, "utf8");
  });
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<Order | null> {
  return serializeWrites(async () => {
    const orders = await loadOrders();
    const idx = orders.findIndex((o) => o.id === id);
    if (idx === -1) return null;
    orders[idx] = { ...orders[idx], status };
    await writeFile(ORDERS_PATH, `${JSON.stringify(orders, null, 2)}\n`, "utf8");
    return orders[idx];
  });
}
