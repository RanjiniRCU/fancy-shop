import Link from "next/link";
import { assertAdminOrRedirect } from "@/lib/admin-session.server";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  assertAdminOrRedirect();

  return (
    <div className="min-h-[100dvh] bg-gray-50 pb-10">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 pt-[env(safe-area-inset-top,0px)]">
        <div className="max-w-6xl mx-auto px-3 min-[400px]:px-4 py-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <nav className="flex flex-nowrap items-center gap-3 sm:gap-4 text-sm font-medium overflow-x-auto overscroll-x-contain pb-0.5 -mx-1 px-1 min-w-0 touch-pan-x">
            <Link href="/admin" className="text-gray-900 font-bold shrink-0 py-1 touch-manipulation">
              Dashboard
            </Link>
            <Link href="/admin/products" className="text-indigo-600 hover:text-indigo-800 shrink-0 py-1 touch-manipulation">
              Products
            </Link>
            <Link href="/" className="text-gray-500 hover:text-gray-800 shrink-0 py-1 touch-manipulation">
              View storefront
            </Link>
          </nav>
          <div className="shrink-0 sm:self-center">
            <AdminLogoutButton />
          </div>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-3 min-[400px]:px-4 py-5 sm:py-8">{children}</div>
    </div>
  );
}
