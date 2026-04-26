"use client";

export default function AdminLogoutButton() {
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" });
        window.location.href = "/admin/login";
      }}
      className="text-sm text-gray-600 hover:text-gray-900 min-h-[44px] px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors touch-manipulation w-full sm:w-auto"
    >
      Log out
    </button>
  );
}
