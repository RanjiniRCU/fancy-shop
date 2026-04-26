"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore, selectCartCount } from "@/store/cart";
import BrandLogo from "@/components/BrandLogo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
];

const menuTop = "top-[calc(4rem+env(safe-area-inset-top,0px))]";

export default function Navbar() {
  const pathname = usePathname();
  const openCart = useCartStore((state) => state.openCart);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const count = useCartStore(selectCartCount);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const linkClass = (href: string) =>
    `flex items-center min-h-[48px] px-4 rounded-xl text-base font-medium transition-colors touch-manipulation ${
      pathname === href ? "text-indigo-600 bg-indigo-50" : "text-gray-800 hover:bg-gray-50 active:bg-gray-100"
    }`;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top,0px)] transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white/90 backdrop-blur-sm"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-2 min-[400px]:px-3 sm:px-6 lg:px-8 h-16 grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5 sm:gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 sm:gap-2.5 text-sm sm:text-lg font-bold tracking-tight justify-self-start min-w-0 max-w-full shrink hover:opacity-90 transition-opacity touch-manipulation"
          >
            <BrandLogo size={32} className="shrink-0 drop-shadow-sm sm:w-[34px] sm:h-[34px]" />
            <span className="inline-flex min-w-0 items-baseline gap-0.5 min-[400px]:gap-1">
              <span className="text-gray-900 shrink-0 text-xs min-[400px]:text-sm sm:text-lg">GV</span>
              <span className="text-indigo-600 truncate max-[320px]:max-w-[5.5rem] max-[360px]:max-w-[6.75rem] sm:max-w-none text-xs min-[400px]:text-sm sm:text-lg">
                fancy world
              </span>
            </span>
          </Link>

          <div className="hidden md:flex items-center justify-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap touch-manipulation ${
                  pathname === href
                    ? "text-indigo-600 bg-indigo-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-end gap-0.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden p-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors touch-manipulation"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>

            <Link
              href="/cart"
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors whitespace-nowrap touch-manipulation"
            >
              Cart
            </Link>
            <button
              onClick={openCart}
              aria-label={`Open cart${mounted && count > 0 ? `, ${count} items` : ""}`}
              className="relative p-3 rounded-xl text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors touch-manipulation"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {mounted && count > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className={`fixed inset-x-0 bottom-0 z-[60] bg-black/25 md:hidden ${menuTop}`}
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="mobile-nav-menu"
            role="navigation"
            aria-label="Mobile navigation"
            className={`fixed left-0 right-0 z-[65] md:hidden bg-white border-b border-gray-200 shadow-xl py-2 px-2 max-h-[min(75dvh,22rem)] overflow-y-auto ${menuTop}`}
          >
            <div className="flex flex-col max-w-lg mx-auto">
              {navLinks.map(({ href, label }) => (
                <Link key={href} href={href} className={linkClass(href)} onClick={() => setMenuOpen(false)}>
                  {label}
                </Link>
              ))}
              <Link href="/cart" className={linkClass("/cart")} onClick={() => setMenuOpen(false)}>
                Cart
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
