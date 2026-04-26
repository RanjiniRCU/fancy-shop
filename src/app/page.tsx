import Link from "next/link";
import { computeCategories } from "@/lib/catalog-meta";
import { loadProducts } from "@/lib/catalog.server";
import ProductCard from "@/components/ProductCard";
import BanglesCategoryIcon from "@/components/icons/BanglesCategoryIcon";
import NeckChainCategoryIcon from "@/components/icons/NeckChainCategoryIcon";
import EarringsCategoryIcon from "@/components/icons/EarringsCategoryIcon";
import KeychainCategoryIcon from "@/components/icons/KeychainCategoryIcon";
import { formatPrice } from "@/lib/format";
import {
  FREE_SHIPPING_THRESHOLD_INR,
  POLICY_COD_SHORT,
  POLICY_NO_RETURNS_SHORT,
  POLICY_COD_LONG,
  POLICY_NO_RETURNS_LONG,
  SHOP_REGION,
} from "@/lib/shop";

const categoryIcons: Record<string, string> = {
  Bracelets: "💫",
  Rings: "💍",
  Bags: "👜",
  Watches: "⌚",
  "Hair clips & bands": "🎀",
  Perfume: "🌸",
  Makeup: "💄",
};

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await loadProducts();
  const categories = computeCategories(products);
  const featured = products.filter((p) => p.badge === "Popular" || p.rating >= 4.7).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-400 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-400 rounded-full blur-3xl translate-y-1/2" />
        </div>
        <div className="relative max-w-7xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-12 sm:py-24 lg:py-32 flex flex-col items-center text-center gap-5 sm:gap-6">
          <span className="text-indigo-300 text-sm font-semibold uppercase tracking-widest">
            New arrivals in store
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-balance max-w-3xl px-1">
            Shine every day.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-violet-300">
              Your style, elevated.
            </span>
          </h1>
          <p className="text-indigo-200 text-base sm:text-lg max-w-xl leading-relaxed px-1">
            Bangles, neck chains, bracelets, earrings, rings, keychains, bags, watches, hair clips
            &amp; bands, perfume, and makeup — handpicked for everyday glamour. We ship across{" "}
            {SHOP_REGION}; free shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD_INR)}.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 w-full max-w-md sm:max-w-none mt-2 px-2">
            <Link
              href="/products"
              className="bg-white text-indigo-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-indigo-50 transition-colors shadow-lg text-center touch-manipulation min-h-[48px] flex items-center justify-center"
            >
              Shop now
            </Link>
            <Link
              href="/products"
              className="text-white font-medium px-6 py-3.5 rounded-xl border border-white/20 hover:border-white/50 transition-colors text-center touch-manipulation min-h-[48px] flex items-center justify-center"
            >
              Browse categories
            </Link>
          </div>
          <div className="flex flex-col min-[480px]:flex-row min-[480px]:flex-wrap items-center justify-center gap-x-6 gap-y-3 mt-4 text-xs min-[480px]:text-sm text-indigo-300 max-w-2xl">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Free shipping over {formatPrice(FREE_SHIPPING_THRESHOLD_INR)}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <circle cx="12" cy="12" r="9" fill="none" strokeWidth="2" />
                <path strokeLinecap="round" strokeWidth="2" d="M8 12h8" />
              </svg>
              {POLICY_COD_SHORT}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <circle cx="12" cy="12" r="9" fill="none" strokeWidth="2" />
                <path strokeLinecap="round" strokeWidth="2" d="M8 12h8" />
              </svg>
              {POLICY_NO_RETURNS_SHORT}
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Secure checkout
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h2 className="text-xl min-[400px]:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products?category=${encodeURIComponent(category)}`}
              className="group flex flex-col items-center gap-2 sm:gap-3 p-3 sm:p-4 lg:p-5 bg-gray-50 hover:bg-indigo-50 active:bg-indigo-50/80 border border-transparent hover:border-indigo-200 rounded-2xl transition-all duration-200 text-center min-h-[5.75rem] sm:min-h-0 touch-manipulation active:scale-[0.98]"
            >
              <span
                className="shrink-0 flex items-center justify-center text-indigo-500 group-hover:text-indigo-600 transition-colors"
                aria-hidden="true"
              >
                {category === "Bangles" ? (
                  <BanglesCategoryIcon />
                ) : category === "Neck chains" ? (
                  <NeckChainCategoryIcon />
                ) : category === "Earrings" ? (
                  <EarringsCategoryIcon />
                ) : category === "Keychains" ? (
                  <KeychainCategoryIcon />
                ) : (
                  <span className="text-2xl sm:text-3xl">{categoryIcons[category] ?? "🛍️"}</span>
                )}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-gray-700 group-hover:text-indigo-700 transition-colors leading-snug line-clamp-2">
                {category}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section id="top-picks" className="max-w-7xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 scroll-mt-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl min-[400px]:text-2xl font-bold text-gray-900">Top Picks</h2>
            <p className="text-gray-500 text-sm mt-1">Our most loved products right now</p>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors self-start sm:self-auto min-h-[44px] inline-flex items-center touch-manipulation"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust banner */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                ),
                title: "Free Shipping",
                desc: `On all orders over ${formatPrice(FREE_SHIPPING_THRESHOLD_INR)}. Delivery across India.`,
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                ),
                title: "Secure online payments",
                desc: POLICY_COD_LONG,
              },
              {
                icon: (
                  <>
                    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.5"
                      d="M8 12h8"
                    />
                  </>
                ),
                title: "No returns",
                desc: POLICY_NO_RETURNS_LONG,
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {icon}
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{title}</p>
                  <p className="text-sm text-gray-500 mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
