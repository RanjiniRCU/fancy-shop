import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1e1b4b",
};

export const metadata: Metadata = {
  title: {
    default: "GV fancy world — Shop Online in India",
    template: "%s | GV fancy world",
  },
  description:
    "GV fancy world — accessories and beauty for India. Bangles, neck chains, bracelets, earrings, rings, keychains, bags, watches, hair clips & bands, perfume, and makeup. Prices in INR; shipping across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = headers().get("x-pathname") ?? "";
  const isAdmin = pathname.startsWith("/admin");

  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-[family-name:var(--font-geist-sans)] antialiased bg-white`}>
        {isAdmin ? (
          <main className="min-h-[100dvh] w-full max-w-[100vw] overflow-x-hidden pb-[env(safe-area-inset-bottom,0px)] text-gray-900">
            {children}
          </main>
        ) : (
          <>
            <Navbar />
            <CartDrawer />
            <main className="min-h-[100dvh] w-full max-w-[100vw] overflow-x-hidden pt-[calc(4rem+env(safe-area-inset-top,0px))] pb-[env(safe-area-inset-bottom,0px)]">
              {children}
            </main>
            <Footer />
          </>
        )}
      </body>
    </html>
  );
}
