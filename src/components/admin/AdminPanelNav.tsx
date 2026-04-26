"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function navClass(active: boolean) {
  return active
    ? "text-indigo-600 font-semibold shrink-0 py-1 touch-manipulation"
    : "text-gray-600 hover:text-gray-900 shrink-0 py-1 touch-manipulation";
}

export default function AdminPanelNav() {
  const pathname = usePathname() ?? "";
  const onProducts = pathname.startsWith("/admin/products");
  /** Orders dashboard is exactly `/admin` (with optional trailing slash). */
  const onDashboard = !onProducts && /^\/admin\/?$/.test(pathname);

  return (
    <nav className="flex flex-nowrap items-center gap-3 sm:gap-4 text-sm font-medium overflow-x-auto overscroll-x-contain pb-0.5 -mx-1 px-1 min-w-0 touch-pan-x">
      <Link href="/admin" className={navClass(onDashboard)}>
        Dashboard
      </Link>
      <Link href="/admin/products" className={navClass(onProducts)}>
        Products
      </Link>
      <Link href="/" className="text-gray-500 hover:text-gray-800 shrink-0 py-1 touch-manipulation">
        View storefront
      </Link>
    </nav>
  );
}
