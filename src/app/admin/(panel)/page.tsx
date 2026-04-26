"use client";

import { useCallback, useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/orders";
import { ORDER_STATUS_LABELS } from "@/lib/orders";

const STATUS_OPTIONS: OrderStatus[] = [
  "pending_payment",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const load = useCallback(async () => {
    setErr("");
    const res = await fetch("/api/admin/orders", { credentials: "include" });
    if (!res.ok) {
      setErr("Could not load orders.");
      setOrders([]);
      return;
    }
    setOrders(await res.json());
  }, []);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  const updateStatus = async (id: string, status: OrderStatus) => {
    const res = await fetch(`/api/admin/orders/${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status }),
    });
    if (!res.ok) return;
    const updated = (await res.json()) as Order;
    setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
  };

  if (loading) {
    return <p className="text-gray-500">Loading orders…</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Orders</h1>
      <p className="text-sm text-gray-500 mb-6">
        Orders are saved when a customer completes checkout on this site. Change status as you process
        each order.
      </p>
      {err && <p className="text-sm text-rose-600 mb-4">{err}</p>}
      {orders.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center text-gray-500">
          No orders yet. Complete a test checkout from the shop to see one here.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm touch-pan-x -mx-1 px-1 sm:mx-0 sm:px-0">
          <table className="min-w-[640px] w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-left text-gray-600">
                <th className="px-2 sm:px-4 py-3 font-semibold">Order</th>
                <th className="px-2 sm:px-4 py-3 font-semibold">Customer</th>
                <th className="px-2 sm:px-4 py-3 font-semibold">Total</th>
                <th className="px-2 sm:px-4 py-3 font-semibold">Status</th>
                <th className="px-2 sm:px-4 py-3 font-semibold">When</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-gray-50 align-top">
                  <td className="px-2 sm:px-4 py-3 font-mono text-xs text-gray-800">{o.id}</td>
                  <td className="px-2 sm:px-4 py-3">
                    <div className="font-medium text-gray-900">{o.customerName}</div>
                    <div className="text-gray-500 text-xs break-all">{o.customerEmail}</div>
                    {o.phone && <div className="text-gray-500 text-xs">{o.phone}</div>}
                  </td>
                  <td className="px-2 sm:px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">
                    {formatPrice(o.total)}
                  </td>
                  <td className="px-2 sm:px-4 py-3">
                    <select
                      value={o.status}
                      onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)}
                      className="w-full max-w-[11rem] border border-gray-200 rounded-lg px-2 py-2 text-xs sm:text-sm bg-white touch-manipulation"
                      aria-label={`Status for order ${o.id}`}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {ORDER_STATUS_LABELS[s]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-2 sm:px-4 py-3 text-gray-500 whitespace-nowrap text-xs">
                    {new Date(o.createdAt).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
