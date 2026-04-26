import Link from "next/link";
import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for GV fancy world.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <h1 className="text-2xl min-[400px]:text-3xl font-bold text-gray-900 mb-5 sm:mb-6">Privacy</h1>
      <div className="space-y-4 text-gray-600 text-base sm:text-sm leading-relaxed break-words">
        <p>
          GV fancy world (“we”, “us”) respects your privacy. This demo store does not run a
          separate account system; cart data may be stored in your browser (local storage) only on
          your device.
        </p>
        <p>
          Checkout on this site is a demonstration — no real payment is processed, and we do not
          collect or store card numbers through this interface.
        </p>
        <p>
          If you contact us by phone, email, or social media, we will use that information only to
          respond to you. For questions:{" "}
          <a href={CONTACT_PHONE_HREF} className="text-indigo-600 hover:text-indigo-700">
            {CONTACT_PHONE}
          </a>
          {" · "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-600 hover:text-indigo-700">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <p className="text-xs text-gray-400">
          This page is a simple summary and not a substitute for legal advice tailored to your
          business.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center min-h-[48px] mt-8 sm:mt-10 text-sm font-semibold text-indigo-600 hover:text-indigo-700 touch-manipulation"
      >
        ← Home
      </Link>
    </div>
  );
}
