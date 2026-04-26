import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getProductById } from "@/lib/catalog-meta";
import { loadProducts } from "@/lib/catalog.server";
import { formatPrice } from "@/lib/format";
import {
  FREE_SHIPPING_THRESHOLD_INR,
  POLICY_COD_SHORT,
  POLICY_NO_RETURNS_SHORT,
} from "@/lib/shop";
import AddToCartButton from "./AddToCartButton";

interface Props {
  params: { id: string };
}

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const products = await loadProducts();
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const products = await loadProducts();
  const product = getProductById(params.id, products);
  if (!product) return {};
  return { title: product.name, description: product.description };
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-5 h-5 ${star <= Math.round(rating) ? "text-amber-400" : "text-gray-200"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-sm text-gray-500">
        {rating} ({count.toLocaleString("en-IN")} reviews)
      </span>
    </div>
  );
}

const badgeColors: Record<string, string> = {
  New: "bg-emerald-100 text-emerald-700",
  Sale: "bg-rose-100 text-rose-700",
  Popular: "bg-amber-100 text-amber-700",
};

export default async function ProductDetailPage({ params }: Props) {
  const products = await loadProducts();
  const product = getProductById(params.id, products);
  if (!product) notFound();

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-5 sm:py-10">
      <nav
        className="flex items-center gap-2 text-sm text-gray-500 mb-6 sm:mb-8 overflow-x-auto overflow-y-hidden pb-1 -mx-1 px-1 touch-pan-x"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-gray-900 transition-colors shrink-0">
          Home
        </Link>
        <span className="shrink-0">/</span>
        <Link href="/products" className="hover:text-gray-900 transition-colors shrink-0">
          Shop
        </Link>
        <span className="shrink-0">/</span>
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-gray-900 transition-colors shrink-0"
        >
          {product.category}
        </Link>
        <span className="shrink-0">/</span>
        <span className="text-gray-900 font-medium truncate max-w-[min(160px,40vw)] min-[400px]:max-w-[min(200px,45vw)] sm:max-w-[240px] shrink-0">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {product.badge && (
            <span
              className={`absolute top-4 left-4 text-sm font-semibold px-3 py-1.5 rounded-full ${
                badgeColors[product.badge] ?? "bg-gray-100 text-gray-700"
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-semibold text-indigo-500 uppercase tracking-wider mb-2">
            {product.category}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">{product.name}</h1>

          <div className="mt-4">
            <StarRating rating={product.rating} count={product.reviewCount} />
          </div>

          <div className="flex items-baseline gap-3 mt-6 flex-wrap">
            <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                <span className="text-sm font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">
                  {discount}% off
                </span>
              </>
            )}
          </div>

          <p className="mt-6 text-gray-600 leading-relaxed">{product.description}</p>

          <div className="mt-6 p-4 bg-gray-50 rounded-xl flex items-center gap-3">
            {product.inStock ? (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex-shrink-0" />
                <span className="text-sm text-emerald-700 font-medium">In stock — ready to ship</span>
              </>
            ) : (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300 flex-shrink-0" />
                <span className="text-sm text-gray-500">Out of stock</span>
              </>
            )}
          </div>

          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>

          <div className="mt-8 space-y-3 text-sm text-gray-500">
            {[
              `Free shipping on orders over ${formatPrice(FREE_SHIPPING_THRESHOLD_INR)} (India)`,
              POLICY_COD_SHORT,
              POLICY_NO_RETURNS_SHORT,
              "Secure checkout with SSL encryption",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                {item === POLICY_COD_SHORT || item === POLICY_NO_RETURNS_SHORT ? (
                  <svg
                    className="w-4 h-4 text-indigo-500 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <circle cx="12" cy="12" r="9" fill="none" strokeWidth="2" />
                    <path strokeLinecap="round" strokeWidth="2" d="M8 12h8" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4 text-indigo-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
