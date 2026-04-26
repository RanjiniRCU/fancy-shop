"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore, selectCartTotal } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import {
  FREE_SHIPPING_THRESHOLD_INR,
  GST_RATE,
  POLICY_COD_SHORT,
  POLICY_NO_RETURNS_SHORT,
  SHIPPING_FLAT_INR,
} from "@/lib/shop";
export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const total = useCartStore(selectCartTotal);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-48 mx-auto" />
          <div className="h-40 bg-gray-100 rounded-2xl" />
        </div>
      </div>
    );
  }

  const shipping = total >= FREE_SHIPPING_THRESHOLD_INR ? 0 : SHIPPING_FLAT_INR;
  const tax = total * GST_RATE;
  const orderTotal = total + shipping + tax;

  return (
    <div className="max-w-6xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <h1 className="text-2xl min-[400px]:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center gap-5">
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-900">Your cart is empty</p>
            <p className="text-gray-500 mt-2">Looks like you haven&apos;t added anything yet.</p>
          </div>
          <Link
            href="/products"
            className="mt-2 inline-flex items-center justify-center gap-2 min-h-[48px] w-full max-w-xs sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors touch-manipulation"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-500">
                {items.length} {items.length === 1 ? "item" : "items"} in cart
              </p>
              <button
                onClick={clearCart}
                className="text-sm text-gray-400 hover:text-red-500 transition-colors"
              >
                Clear all
              </button>
            </div>
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex flex-col gap-4 sm:flex-row sm:gap-5 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm"
                >
                  <Link
                    href={`/products/${product.id}`}
                    className="relative w-28 h-28 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 self-start"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-indigo-500 uppercase tracking-wider">
                          {product.category}
                        </p>
                        <Link href={`/products/${product.id}`}>
                          <p className="font-semibold text-gray-900 leading-snug hover:text-indigo-600 transition-colors">
                            {product.name}
                          </p>
                        </Link>
                      </div>
                      <p className="font-bold text-gray-900 flex-shrink-0 text-lg sm:text-right">
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-auto pt-3">
                      <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="min-h-[44px] min-w-[44px] px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors touch-manipulation"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="min-h-[44px] min-w-[3rem] flex items-center justify-center px-2 text-sm font-semibold text-gray-900 select-none border-x border-gray-200">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="min-h-[44px] min-w-[44px] px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors touch-manipulation"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="text-sm text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 mt-6 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
            >
              ← Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-emerald-600 font-medium" : ""}>
                    {shipping === 0 ? "Free" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (18%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                {total < FREE_SHIPPING_THRESHOLD_INR && (
                  <p className="text-xs text-indigo-600 bg-indigo-50 rounded-lg px-3 py-2">
                    Add {formatPrice(FREE_SHIPPING_THRESHOLD_INR - total)} more for free shipping!
                  </p>
                )}
                <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-base text-gray-900">
                  <span>Total</span>
                  <span>{formatPrice(orderTotal)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="mt-6 flex items-center justify-center w-full min-h-[48px] text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base py-3.5 rounded-xl transition-colors shadow-md shadow-indigo-100 touch-manipulation active:scale-[0.99]"
              >
                Proceed to Checkout
              </Link>
              <p className="text-xs text-center text-gray-400 mt-3 leading-relaxed">
                {POLICY_COD_SHORT} {POLICY_NO_RETURNS_SHORT} Secure checkout — SSL encrypted.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
