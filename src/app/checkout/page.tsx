"use client";

import { useEffect, useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCartStore, selectCartTotal } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import {
  FREE_SHIPPING_THRESHOLD_INR,
  GST_RATE,
  POLICY_COD_SHORT,
  POLICY_NO_RETURNS_SHORT,
  SHIPPING_FLAT_INR,
} from "@/lib/shop";

type Step = "shipping" | "payment";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const total = useCartStore(selectCartTotal);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>("shipping");
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "India",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="animate-pulse space-y-6">
          <div className="h-9 bg-gray-200 rounded-lg w-48" />
          <div className="h-10 bg-gray-100 rounded-xl w-64" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            <div className="lg:col-span-2 space-y-4">
              <div className="h-64 bg-gray-100 rounded-2xl" />
              <div className="h-64 bg-gray-100 rounded-2xl" />
            </div>
            <div className="h-80 bg-gray-100 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <p className="text-xl font-semibold text-gray-900">Your cart is empty</p>
        <Link href="/products" className="mt-4 inline-block text-indigo-600 hover:text-indigo-700 font-medium">
          Go shopping →
        </Link>
      </div>
    );
  }

  const shipping = total >= FREE_SHIPPING_THRESHOLD_INR ? 0 : SHIPPING_FLAT_INR;
  const tax = total * GST_RATE;
  const orderTotal = total + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let formatted = value;
    if (name === "cardNumber") {
      formatted = value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    }
    if (name === "expiry") {
      formatted = value.replace(/\D/g, "").slice(0, 4).replace(/(.{2})/, "$1/");
    }
    if (name === "cvv") {
      formatted = value.replace(/\D/g, "").slice(0, 4);
    }
    setForm((prev) => ({ ...prev, [name]: formatted }));
  };

  const handleShippingNext = (e: FormEvent) => {
    e.preventDefault();
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 1200));
      const orderId = `GVW-${Math.random().toString(36).slice(2, 9).toUpperCase()}`;
      const orderPayload = {
        id: orderId,
        createdAt: new Date().toISOString(),
        status: "paid" as const,
        customerEmail: form.email.trim(),
        customerName: `${form.firstName} ${form.lastName}`.trim(),
        phone: form.phone.trim(),
        shippingAddress: form.address.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        zip: form.zip.trim(),
        country: form.country.trim(),
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          name: product.name,
          quantity,
          priceEach: product.price,
        })),
        subtotal: total,
        shipping,
        tax,
        total: orderTotal,
      };
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderPayload),
        });
        if (!res.ok) {
          console.error("Order save failed", await res.text());
        }
      } catch (err) {
        console.error("Order save error", err);
      }
      clearCart();
      router.push(`/success?order=${orderId}&email=${encodeURIComponent(form.email)}`);
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full px-4 py-3.5 sm:py-3 border border-gray-200 rounded-xl text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder-gray-400 transition-shadow touch-manipulation";

  return (
    <div className="max-w-6xl mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <h1 className="text-2xl min-[400px]:text-3xl font-bold text-gray-900 mb-2">Checkout</h1>

      {/* Step indicator */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-8 sm:mb-10">
        <div className="flex items-center gap-2">
          <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === "shipping" ? "bg-indigo-600 text-white" : "bg-emerald-500 text-white"}`}>
            {step === "shipping" ? "1" : "✓"}
          </span>
          <span className={`text-sm font-medium ${step === "shipping" ? "text-indigo-600" : "text-gray-500"}`}>
            Shipping
          </span>
        </div>
        <div className="flex-1 h-px bg-gray-200 max-w-12" />
        <div className="flex items-center gap-2">
          <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step === "payment" ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-500"}`}>
            2
          </span>
          <span className={`text-sm font-medium ${step === "payment" ? "text-indigo-600" : "text-gray-400"}`}>
            Payment
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
        {/* Form */}
        <div className="lg:col-span-2">
          {step === "shipping" ? (
            <form onSubmit={handleShippingNext} className="space-y-6">
              <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5">Contact Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      First name <span className="text-rose-500">*</span>
                    </label>
                    <input id="firstName" name="firstName" type="text" required value={form.firstName} onChange={handleChange} placeholder="Jane" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Last name <span className="text-rose-500">*</span>
                    </label>
                    <input id="lastName" name="lastName" type="text" required value={form.lastName} onChange={handleChange} placeholder="Smith" className={inputCls} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Email address <span className="text-rose-500">*</span>
                    </label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="jane@example.com" className={inputCls} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="phone" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Phone number
                    </label>
                    <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" className={inputCls} />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-5">Shipping Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Street address <span className="text-rose-500">*</span>
                    </label>
                    <input id="address" name="address" type="text" required value={form.address} onChange={handleChange} placeholder="Flat / street, area, landmark" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="city" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      City <span className="text-rose-500">*</span>
                    </label>
                    <input id="city" name="city" type="text" required value={form.city} onChange={handleChange} placeholder="Mumbai" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="state" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      State <span className="text-rose-500">*</span>
                    </label>
                    <input id="state" name="state" type="text" required value={form.state} onChange={handleChange} placeholder="Maharashtra" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="zip" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      PIN code <span className="text-rose-500">*</span>
                    </label>
                    <input id="zip" name="zip" type="text" required value={form.zip} onChange={handleChange} placeholder="400001" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Country
                    </label>
                    <select id="country" name="country" value={form.country} onChange={handleChange} className={inputCls}>
                      <option>India</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>United Arab Emirates</option>
                      <option>Singapore</option>
                    </select>
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-500 leading-relaxed bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                {POLICY_NO_RETURNS_SHORT} {POLICY_COD_SHORT}
              </p>
              <button
                type="submit"
                className="w-full min-h-[52px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-4 rounded-2xl transition-colors text-base shadow-lg shadow-indigo-100 touch-manipulation active:scale-[0.99]"
              >
                Continue to Payment →
              </button>
            </form>
          ) : (
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              <button
                type="button"
                onClick={() => setStep("shipping")}
                className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium mb-2"
              >
                ← Back to shipping
              </button>

              <div className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 shadow-sm">
                <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-1">Payment Details</h2>
                <p className="text-sm text-gray-500 mb-2 break-words">
                  {POLICY_COD_SHORT} This preview only collects demo card details — no real charge is
                  made. Orders are online payment only.
                </p>
                <p className="text-sm text-amber-800/90 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mb-5">
                  {POLICY_NO_RETURNS_SHORT}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="cardNumber" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Card number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="cardNumber"
                      name="cardNumber"
                      type="text"
                      required
                      value={form.cardNumber}
                      onChange={handleChange}
                      placeholder="4242 4242 4242 4242"
                      maxLength={19}
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cardName" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Name on card <span className="text-rose-500">*</span>
                    </label>
                    <input id="cardName" name="cardName" type="text" required value={form.cardName} onChange={handleChange} placeholder="Jane Smith" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="expiry" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Expiry date <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="expiry"
                      name="expiry"
                      type="text"
                      required
                      value={form.expiry}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      maxLength={5}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="cvv" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      CVV <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="cvv"
                      name="cvv"
                      type="text"
                      required
                      value={form.cvv}
                      onChange={handleChange}
                      placeholder="123"
                      maxLength={4}
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[52px] bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white font-semibold py-4 rounded-2xl transition-colors text-base shadow-lg shadow-indigo-100 flex items-center justify-center gap-3 touch-manipulation active:scale-[0.99]"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Placing order…
                  </>
                ) : (
                  `Place Order · ${formatPrice(orderTotal)}`
                )}
              </button>
              <p className="text-xs text-center text-gray-400">
                🔒 SSL secured · No real payment processed in demo mode
              </p>
            </form>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-1 order-first lg:order-last">
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 sm:p-5 lg:sticky lg:top-24">
            <h2 className="font-semibold text-gray-900 mb-4">
              Order ({items.length} {items.length === 1 ? "item" : "items"})
            </h2>
            <ul className="space-y-3 mb-4">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                    <Image src={product.image} alt={product.name} fill className="object-cover" sizes="48px" />
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-900 truncate">{product.name}</p>
                  </div>
                  <p className="text-xs font-semibold text-gray-900 flex-shrink-0">
                    {formatPrice(product.price * quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-emerald-600 font-medium" : ""}>
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>GST (18%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-gray-900 text-base border-t border-gray-200 pt-2">
                <span>Total</span>
                <span>{formatPrice(orderTotal)}</span>
              </div>
              <p className="mt-4 text-xs text-gray-500 leading-relaxed border-t border-gray-200 pt-3">
                {POLICY_NO_RETURNS_SHORT} {POLICY_COD_SHORT}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
