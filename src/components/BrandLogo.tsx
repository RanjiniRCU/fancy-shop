"use client";

import { useId } from "react";

type Props = {
  className?: string;
  /** Square mark size in pixels */
  size?: number;
};

/**
 * Cute brand mark: soft squircle, candy gradient, gem + sparkles (no text — avoids font hydration drift).
 */
export default function BrandLogo({ className = "", size = 40 }: Props) {
  const uid = useId().replace(/:/g, "");
  const gradId = `brand-grad-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="4" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ddd6fe" />
          <stop offset="0.4" stopColor="#818cf8" />
          <stop offset="1" stopColor="#f472b6" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="36" height="36" rx="11" fill={`url(#${gradId})`} />
      <ellipse cx="14" cy="11" rx="9" ry="5.5" fill="white" fillOpacity="0.28" />

      {/* Sparkles */}
      <path
        d="M31 6l0.65 1.5L33 8l-1.35 0.55L31 10l-0.65-1.5L29 8l1.35-0.55L31 6z"
        fill="#fef9c3"
      />
      <path
        d="M7 31l0.45 1L8.5 32.5 7 33l-0.45-1L5.5 32.5 7 32l0.45-1z"
        fill="#fce7f3"
      />

      {/* Cute gem (diamond) */}
      <path
        d="M20 12l6 8-6 10-6-10 6-8z"
        fill="white"
        fillOpacity="0.92"
      />
      <path d="M20 12l-6 8h12l-6-8z" fill="white" fillOpacity="0.45" />
      <path d="M14 20l6 10V20h-6z" fill="#c7d2fe" fillOpacity="0.5" />
      <path d="M26 20l-6 10V20h6z" fill="#fbcfe8" fillOpacity="0.45" />
    </svg>
  );
}
