"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CATEGORY_ORDER } from "@/lib/catalog-meta";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

type FormState = {
  name: string;
  description: string;
  price: string;
  originalPrice: string;
  category: string;
  image: string;
  rating: string;
  reviewCount: string;
  badge: string;
  inStock: boolean;
};

const emptyForm = (): FormState => ({
  name: "",
  description: "",
  price: "",
  originalPrice: "",
  category: CATEGORY_ORDER[0] ?? "Bangles",
  image: "",
  rating: "4.5",
  reviewCount: "0",
  badge: "",
  inStock: true,
});

function productToForm(p: Product): FormState {
  return {
    name: p.name,
    description: p.description,
    price: String(p.price),
    originalPrice: p.originalPrice != null ? String(p.originalPrice) : "",
    category: p.category,
    image: p.image,
    rating: String(p.rating),
    reviewCount: String(p.reviewCount),
    badge: p.badge ?? "",
    inStock: p.inStock,
  };
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const [imageBusy, setImageBusy] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/products", { credentials: "include" });
    if (!res.ok) {
      setProducts([]);
      return;
    }
    setProducts(await res.json());
  }, []);

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [load]);

  const startAdd = () => {
    setEditingId(null);
    setForm(emptyForm());
    setMsg("");
  };

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setForm(productToForm(p));
    setMsg("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setMsg("");
    setImageBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd, credentials: "include" });
      const j = (await res.json().catch(() => ({}))) as { error?: string; url?: string };
      if (!res.ok) {
        setMsg(j.error || "Upload failed");
        return;
      }
      if (j.url) setForm((f) => ({ ...f, image: j.url! }));
    } catch {
      setMsg("Upload failed.");
    } finally {
      setImageBusy(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    if (!form.image.trim()) {
      setMsg("Add an image URL or upload a file.");
      return;
    }
    const price = Number(form.price);
    if (!Number.isFinite(price) || price < 0) {
      setMsg("Enter a valid price.");
      return;
    }
    const body = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Math.round(price),
      originalPrice: form.originalPrice.trim() ? Math.round(Number(form.originalPrice)) : undefined,
      category: form.category.trim(),
      image: form.image.trim(),
      rating: Number(form.rating) || 4.5,
      reviewCount: Math.round(Number(form.reviewCount)) || 0,
      badge: form.badge.trim() || undefined,
      inStock: form.inStock,
    };

    try {
      if (editingId) {
        const res = await fetch(`/api/admin/products/${encodeURIComponent(editingId)}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          const j = (await res.json().catch(() => ({}))) as { error?: string };
          setMsg(j.error || "Update failed");
          return;
        }
        const updated = (await res.json()) as Product;
        setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        setMsg("Product updated.");
      } else {
        const res = await fetch("/api/admin/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          const j = (await res.json().catch(() => ({}))) as { error?: string };
          setMsg(j.error || "Create failed");
          return;
        }
        const created = (await res.json()) as Product;
        setProducts((prev) => [...prev, created]);
        setMsg("Product added.");
        setForm(emptyForm());
      }
    } catch {
      setMsg("Network error.");
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm("Delete this product from the catalog?")) return;
    const res = await fetch(`/api/admin/products/${encodeURIComponent(id)}`, {
      method: "DELETE",
      credentials: "include",
    });
    if (!res.ok) return;
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editingId === id) startAdd();
  };

  if (loading) {
    return <p className="text-gray-500">Loading products…</p>;
  }

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
      </div>

      <section className="bg-white border border-gray-200 rounded-2xl p-4 min-[400px]:p-5 sm:p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {editingId ? `Edit product #${editingId}` : "Add new product"}
        </h2>
        {editingId && (
          <button
            type="button"
            onClick={startAdd}
            className="mb-4 text-sm text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Cancel edit — add new instead
          </button>
        )}
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-700 mb-1">Name</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
            <textarea
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm min-h-[100px]"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Price (INR)</label>
            <input
              type="number"
              min={0}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Original price (optional)</label>
            <input
              type="number"
              min={0}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm"
              value={form.originalPrice}
              onChange={(e) => setForm((f) => ({ ...f, originalPrice: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Category</label>
            <select
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm"
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            >
              {CATEGORY_ORDER.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-gray-700 mb-1">Image</label>
            <div className="flex flex-col gap-2">
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={onImageFile}
                disabled={imageBusy}
                aria-label="Upload product image"
                className="block w-full text-sm text-gray-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-4 file:py-2 file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100 disabled:opacity-50"
              />
              {imageBusy && <p className="text-xs text-gray-500">Uploading…</p>}
              <input
                type="text"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm"
                value={form.image}
                onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                placeholder="https://… or /uploads/… after choosing a file"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Rating (0–5)</label>
            <input
              type="number"
              step="0.1"
              min={0}
              max={5}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm"
              value={form.rating}
              onChange={(e) => setForm((f) => ({ ...f, rating: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Review count</label>
            <input
              type="number"
              min={0}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm"
              value={form.reviewCount}
              onChange={(e) => setForm((f) => ({ ...f, reviewCount: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Badge (optional)</label>
            <input
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-base sm:text-sm"
              value={form.badge}
              onChange={(e) => setForm((f) => ({ ...f, badge: e.target.value }))}
              placeholder="Popular, Sale, New…"
            />
          </div>
          <div className="flex items-center gap-2 pt-6">
            <input
              id="instock"
              type="checkbox"
              checked={form.inStock}
              onChange={(e) => setForm((f) => ({ ...f, inStock: e.target.checked }))}
              className="rounded border-gray-300"
            />
            <label htmlFor="instock" className="text-sm text-gray-700">
              In stock
            </label>
          </div>
          <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="min-h-[48px] px-6 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 touch-manipulation"
            >
              {editingId ? "Save changes" : "Add product"}
            </button>
            {msg && <p className="text-sm text-gray-600 self-center">{msg}</p>}
          </div>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Catalog ({products.length})</h2>
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm -mx-1 px-1 sm:mx-0 sm:px-0 touch-pan-x">
          <table className="min-w-[560px] w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50 text-left text-gray-600">
                <th className="px-2 sm:px-3 py-2 font-semibold">ID</th>
                <th className="px-2 sm:px-3 py-2 font-semibold">Name</th>
                <th className="px-2 sm:px-3 py-2 font-semibold">Category</th>
                <th className="px-2 sm:px-3 py-2 font-semibold">Price</th>
                <th className="px-2 sm:px-3 py-2 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-gray-50">
                  <td className="px-2 sm:px-3 py-2 font-mono text-xs whitespace-nowrap">{p.id}</td>
                  <td className="px-2 sm:px-3 py-2 max-w-[140px] sm:max-w-[200px] truncate">
                    <Link href={`/products/${p.id}`} className="text-indigo-600 hover:underline">
                      {p.name}
                    </Link>
                  </td>
                  <td className="px-2 sm:px-3 py-2 text-gray-600 whitespace-nowrap">{p.category}</td>
                  <td className="px-2 sm:px-3 py-2 font-medium whitespace-nowrap">{formatPrice(p.price)}</td>
                  <td className="px-2 sm:px-3 py-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => startEdit(p)}
                      className="text-indigo-600 hover:text-indigo-800 font-medium mr-3"
                    >
                      Edit
                    </button>
                    <button type="button" onClick={() => remove(p.id)} className="text-rose-600 hover:text-rose-800">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
