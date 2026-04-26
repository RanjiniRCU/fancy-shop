import Link from "next/link";
import type { Metadata } from "next";
import {
  CONTACT_EMAIL,
  CONTACT_INSTAGRAM_URL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/lib/contact";
import { POLICY_COD_SHORT, POLICY_NO_RETURNS_LONG } from "@/lib/shop";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "GV fancy world — accessories and beauty for India. Prices in INR. Bangles, jewelry, bags, perfume, makeup, and more.",
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <h1 className="text-2xl min-[400px]:text-3xl font-bold text-gray-900 mb-5 sm:mb-6">About GV fancy world</h1>
      <div className="text-gray-600 space-y-4 leading-relaxed">
        <p>
          GV fancy world is a curated online shop for customers in{" "}
          <span className="font-semibold text-gray-900">India</span> — think bangles, neck chains,
          bracelets, earrings, rings, keychains, bags, watches, hair clips and bands, fragrances,
          and makeup you will love every day. Prices are shown in INR. We focus on quality pieces
          and a smooth shopping experience, from browsing to checkout.
        </p>
        <p>
          <span className="font-semibold text-gray-900">Orders &amp; delivery.</span>{" "}
          {POLICY_NO_RETURNS_LONG} {POLICY_COD_SHORT}
        </p>
        <p id="updates">
          <span className="font-semibold text-gray-900">Updates.</span> New drops and seasonal
          picks appear on our{" "}
          <Link href="/products" className="text-indigo-600 hover:text-indigo-700 font-medium">
            shop
          </Link>{" "}
          regularly — follow us on social for the latest.
        </p>
        <div>
          <p className="font-semibold text-gray-900 mb-2">Contact.</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>
              <a
                href={CONTACT_PHONE_HREF}
                className="text-indigo-600 hover:text-indigo-700 inline-flex min-h-[44px] sm:min-h-[40px] items-center touch-manipulation"
              >
                {CONTACT_PHONE}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-indigo-600 hover:text-indigo-700 break-all inline-flex min-h-[44px] sm:min-h-[40px] items-center touch-manipulation"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a
                href={CONTACT_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-700 inline-flex min-h-[44px] sm:min-h-[40px] items-center touch-manipulation"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <Link
        href="/products"
        className="inline-flex items-center min-h-[48px] mt-8 sm:mt-10 text-sm font-semibold text-indigo-600 hover:text-indigo-700 touch-manipulation"
      >
        ← Back to shop
      </Link>
    </div>
  );
}
