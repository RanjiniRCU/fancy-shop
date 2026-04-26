import { assertAdminOrRedirect } from "@/lib/admin-session.server";
import AdminLogoutButton from "@/components/admin/AdminLogoutButton";
import AdminPanelNav from "@/components/admin/AdminPanelNav";

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  assertAdminOrRedirect();

  return (
    <div className="min-h-[100dvh] bg-gray-50 pb-10">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 pt-[env(safe-area-inset-top,0px)]">
        <div className="max-w-6xl mx-auto px-3 min-[400px]:px-4 py-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <AdminPanelNav />
          <div className="shrink-0 sm:self-center">
            <AdminLogoutButton />
          </div>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-3 min-[400px]:px-4 py-5 sm:py-8">{children}</div>
    </div>
  );
}
