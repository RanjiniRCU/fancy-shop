/**
 * Filigree-style drop earring: flared top with pierced cutouts, jump ring, teardrop — inspired by gold danglers.
 */
export default function EarringsCategoryIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      focusable="false"
    >
      {/* fan top — stroked filigree outline */}
      <path
        d="M12 3.4c-2.85 1.35-4.75 3.45-5.45 5.45l1.1.45c.45-1.35 1.85-2.85 4.35-3.95 2.5 1.1 3.9 2.6 4.35 3.95l1.1-.45C16.75 6.85 14.85 4.75 12 3.4z"
        className="fill-amber-500/95 stroke-amber-700"
        strokeWidth="0.45"
        strokeLinejoin="round"
      />
      {/* three vertical pierced “slots” */}
      <path
        d="M9.35 5.15v3.1M12 4.6v3.35M14.65 5.15v3.1"
        className="stroke-amber-950/35"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      {/* stem + knot + bail */}
      <path
        d="M12 8.85v1.15c-.35.15-.65.45-.75.85-.1.5.2.95.75 1.05.55-.1.85-.55.75-1.05-.1-.4-.4-.7-.75-.85V10.9"
        className="stroke-amber-700"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* jump ring */}
      <ellipse
        cx="12"
        cy="12.35"
        rx="1.15"
        ry="0.95"
        className="stroke-amber-700"
        strokeWidth="0.75"
        fill="none"
      />
      {/* teardrop pendant */}
      <path
        d="M12 13.35c-1.35 2-2.05 3.45-2.05 4.55a2.05 2.05 0 004.1 0c0-1.1-.7-2.55-2.05-4.55z"
        className="fill-amber-400 stroke-amber-600"
        strokeWidth="0.45"
        strokeLinejoin="round"
      />
      {/* soft highlight on drop */}
      <path
        d="M12 14.45c-.55.85-.9 1.55-1.05 2.15"
        className="stroke-amber-200/70"
        strokeWidth="0.35"
        strokeLinecap="round"
      />
    </svg>
  );
}
