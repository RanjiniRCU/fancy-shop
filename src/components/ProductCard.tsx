"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

interface Props {
  product: Product;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Rating: ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= Math.round(rating) ? "text-amber-400" : "text-gray-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const badgeColors: Record<string, string> = {
  New: "bg-emerald-100 text-emerald-700",
  Sale: "bg-rose-100 text-rose-700",
  Popular: "bg-amber-100 text-amber-700",
};

export default function ProductCard({ product }: Props) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      <Link href={`/products/${product.id}`} className="relative block overflow-hidden bg-gray-50 aspect-square">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
              badgeColors[product.badge] ?? "bg-gray-100 text-gray-700"
            }`}
          >
            {product.badge}
          </span>
        )}
      </Link>

      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <p className="text-xs font-medium text-indigo-500 uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm font-semibold text-gray-900 leading-snug hover:text-indigo-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mt-2">
          <StarRating rating={product.rating} />
          <span className="text-xs text-gray-500">
            ({product.reviewCount.toLocaleString("en-IN")})
          </span>
        </div>

        <div className="flex items-end justify-between mt-auto pt-4">
          <div>
            <p className="text-base font-bold text-gray-900">
              {formatPrice(product.price)}
            </p>
            {product.originalPrice && (
              <p className="text-xs text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => addItem(product)}
            disabled={!product.inStock}
            className="flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] sm:min-w-0 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors touch-manipulation active:scale-[0.98]"
            aria-label={`Add ${product.name} to cart`}
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
