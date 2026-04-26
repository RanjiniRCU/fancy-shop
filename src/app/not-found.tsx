import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-3 min-[400px]:px-4">
      <div className="text-center max-w-md mx-auto">
        <p className="text-6xl min-[400px]:text-7xl sm:text-8xl font-extrabold text-indigo-100 select-none leading-none">
          404
        </p>
        <h1 className="text-xl min-[400px]:text-2xl font-bold text-gray-900 -mt-2 sm:-mt-4 mb-3">Page not found</h1>
        <p className="text-gray-500 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[48px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors touch-manipulation"
          >
            Go Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center min-h-[48px] border border-gray-200 hover:border-gray-300 text-gray-700 font-medium px-6 py-3 rounded-xl transition-colors touch-manipulation"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
