import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmed",
};

interface Props {
  searchParams: { order?: string; email?: string };
}

export default function SuccessPage({ searchParams }: Props) {
  const orderId = searchParams.order ?? "GVW-XXXXXXX";
  const email = searchParams.email;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-3 min-[400px]:px-4 py-12 sm:py-20">
      <div className="max-w-lg w-full text-center min-w-0">
        {/* Success icon */}
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl min-[400px]:text-3xl font-extrabold text-gray-900 mb-3">
          Order confirmed!
        </h1>
        <p className="text-gray-500 text-base sm:text-lg leading-relaxed px-1">
          Thank you for your purchase. Your order has been received and is being
          processed.
        </p>

        <div className="mt-8 bg-gray-50 border border-gray-100 rounded-2xl p-4 sm:p-6 text-left">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Order Details
          </h2>
          <div className="space-y-3">
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center">
              <span className="text-sm text-gray-600 shrink-0">Order number</span>
              <span className="text-sm font-bold text-gray-900 font-mono break-all text-right sm:text-right">
                {orderId}
              </span>
            </div>
            {email && (
              <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-start">
                <span className="text-sm text-gray-600 shrink-0">Confirmation sent to</span>
                <span className="text-sm font-medium text-gray-900 break-all sm:text-right sm:max-w-[60%]">
                  {email}
                </span>
              </div>
            )}
            <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:items-center">
              <span className="text-sm text-gray-600 shrink-0">Estimated delivery</span>
              <span className="text-sm font-medium text-gray-900 sm:text-right">5–7 business days (India)</span>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-indigo-50 rounded-xl flex items-start gap-3 text-left">
          <svg className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-indigo-700">
            This is a demo store — no real payment or shipment was processed.
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center px-1">
          <Link
            href="/products"
            className="inline-flex items-center justify-center min-h-[48px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors touch-manipulation"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[48px] border border-gray-200 hover:border-gray-300 text-gray-700 font-medium px-8 py-3.5 rounded-xl transition-colors touch-manipulation"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
