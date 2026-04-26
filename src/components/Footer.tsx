import type { ReactNode } from "react";
import Link from "next/link";
import {
  CONTACT_EMAIL,
  CONTACT_INSTAGRAM_URL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  STORE_ADDRESS_LINES,
  STORE_MAPS_URL,
} from "@/lib/contact";
import { formatPrice } from "@/lib/format";
import {
  FREE_SHIPPING_THRESHOLD_INR,
  POLICY_COD_SHORT,
  POLICY_NO_RETURNS_SHORT,
  SHOP_REGION,
} from "@/lib/shop";

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <p className="text-white font-serif text-base font-bold mb-4 tracking-wide">{children}</p>
  );
}

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-12 sm:mt-16 md:mt-24">
      <div className="max-w-7xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-8 sm:py-14 pb-[max(2.5rem,env(safe-area-inset-bottom,0px))]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10 xl:gap-8">
          {/* Quick links */}
          <div>
            <FooterHeading>Quick Links</FooterHeading>
            <ul className="space-y-1 sm:space-y-2.5 text-sm font-serif [&_a]:inline-block [&_a]:py-2 [&_a]:min-h-[44px] sm:[&_a]:min-h-0 sm:[&_a]:py-0.5 [&_a]:leading-snug [&_a]:touch-manipulation">
              <li>
                <Link href="/products?category=Perfume" className="hover:text-white transition-colors">
                  Best Seller
                </Link>
              </li>
              <li>
                <Link href="/products?category=Earrings" className="hover:text-white transition-colors">
                  Trending Products
                </Link>
              </li>
              <li>
                <Link href="/#top-picks" className="hover:text-white transition-colors">
                  Feature Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <FooterHeading>Categories</FooterHeading>
            <ul className="space-y-1 sm:space-y-2.5 text-sm font-serif [&_a]:inline-block [&_a]:py-2 [&_a]:min-h-[44px] sm:[&_a]:min-h-0 sm:[&_a]:py-0.5 [&_a]:leading-snug [&_a]:touch-manipulation">
              <li>
                <Link href="/products?category=Bangles" className="hover:text-white transition-colors">
                  Bangles
                </Link>
              </li>
              <li>
                <Link
                  href={`/products?category=${encodeURIComponent("Neck chains")}`}
                  className="hover:text-white transition-colors"
                >
                  Neck chains
                </Link>
              </li>
              <li>
                <Link href="/products?category=Bracelets" className="hover:text-white transition-colors">
                  Bracelets
                </Link>
              </li>
              <li>
                <Link href="/products?category=Earrings" className="hover:text-white transition-colors">
                  Earrings
                </Link>
              </li>
              <li>
                <Link href="/products?category=Rings" className="hover:text-white transition-colors">
                  Rings
                </Link>
              </li>
              <li>
                <Link href="/products?category=Keychains" className="hover:text-white transition-colors">
                  Keychains
                </Link>
              </li>
              <li>
                <Link href="/products?category=Bags" className="hover:text-white transition-colors">
                  Bags
                </Link>
              </li>
              <li>
                <Link href="/products?category=Watches" className="hover:text-white transition-colors">
                  Watches
                </Link>
              </li>
              <li>
                <Link
                  href={`/products?category=${encodeURIComponent("Hair clips & bands")}`}
                  className="hover:text-white transition-colors"
                >
                  Hair clips &amp; bands
                </Link>
              </li>
              <li>
                <Link href="/products?category=Perfume" className="hover:text-white transition-colors">
                  Perfume
                </Link>
              </li>
              <li>
                <Link href="/products?category=Makeup" className="hover:text-white transition-colors">
                  Makeup
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  All products
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <FooterHeading>Customer Service</FooterHeading>
            <ul className="space-y-1 sm:space-y-2.5 text-sm font-serif [&_a]:inline-block [&_a]:py-2 [&_a]:min-h-[44px] sm:[&_a]:min-h-0 sm:[&_a]:py-0.5 [&_a]:leading-snug [&_a]:touch-manipulation">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/about#updates" className="hover:text-white transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition-colors">
                  View cart
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-white transition-colors">
                  Checkout
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-white transition-colors">
                  Store owner login
                </Link>
              </li>
            </ul>
          </div>

          {/* About + contact */}
          <div>
            <FooterHeading>About GV fancy world</FooterHeading>
            <p className="text-sm font-serif leading-relaxed mb-5">
              We bring you bangles, neck chains, bracelets, earrings, rings, keychains, bags,
              watches, hair clips &amp; bands, perfume, and makeup with care — pieces to brighten
              your routine. We ship across {SHOP_REGION}; free shipping on orders over{" "}
              {formatPrice(FREE_SHIPPING_THRESHOLD_INR)}. {POLICY_NO_RETURNS_SHORT}{" "}
              {POLICY_COD_SHORT}
            </p>
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/80 font-serif mb-2">
                Store location
              </p>
              <a
                href={STORE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex gap-2.5 text-sm font-serif text-gray-400 hover:text-white transition-colors group max-w-sm"
              >
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5 text-white/90 group-hover:text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.75}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="leading-relaxed">
                  {STORE_ADDRESS_LINES.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <span className="mt-1 block text-xs text-gray-500 group-hover:text-indigo-200">
                    Open in Maps →
                  </span>
                </span>
              </a>
            </div>
            <ul className="space-y-2 text-sm [&_a]:inline-flex [&_a]:items-center [&_a]:min-h-[44px] sm:[&_a]:min-h-0 [&_a]:py-1 sm:[&_a]:py-0 [&_a]:touch-manipulation">
              <li>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors font-serif"
                >
                  <svg className="w-4 h-4 shrink-0 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{CONTACT_PHONE}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors font-serif"
                >
                  <svg className="w-4 h-4 shrink-0 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="break-all">{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors font-serif"
                >
                  <svg className="w-4 h-4 shrink-0 text-white/90" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Supported payments (decorative — demo store) */}
          <div>
            <FooterHeading>Supported Payments</FooterHeading>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white/90 tracking-wide">
                Razorpay
              </span>
              <span className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white/90 tracking-wide">
                UPI
              </span>
            </div>
            <p className="mt-3 text-xs text-gray-500 font-serif leading-snug">
              Demo checkout only — no live charges on this preview site.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
