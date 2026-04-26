/**
 * Gold kada silhouette with central double-pod + bead motif and green / red meenakari-style accents.
 */
export default function BanglesCategoryIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id="banglesCatPodL" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#065f46" />
          <stop offset="45%" stopColor="#047857" />
          <stop offset="55%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
        <linearGradient id="banglesCatPodR" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="40%" stopColor="#b91c1c" />
          <stop offset="60%" stopColor="#047857" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
      </defs>
      {/* ridged outer ring — dashed second stroke reads as milled edge */}
      <circle
        cx="12"
        cy="10.75"
        r="7.15"
        className="stroke-amber-600"
        strokeWidth="2.15"
        strokeLinecap="round"
      />
      <circle
        cx="12"
        cy="10.75"
        r="7.15"
        className="stroke-amber-400/90"
        strokeWidth="1.1"
        strokeDasharray="0.55 0.95"
        strokeLinecap="round"
      />
      <circle
        cx="12"
        cy="10.75"
        r="5.35"
        className="stroke-amber-200/50"
        strokeWidth="0.45"
      />
      {/* central ornament: two pods + bead */}
      <path
        d="M9.35 17.1c-1.15-.25-2.05-1.35-1.85-2.55.15-.95.85-1.65 1.75-1.85.45-.1.95-.05 1.35.15.35.2.6.55.7.95.2.85-.35 1.75-1.15 2.15-.35.2-.8.25-1.2.15z"
        fill="url(#banglesCatPodL)"
        stroke="#b45309"
        strokeWidth="0.4"
      />
      <path
        d="M14.65 17.1c1.15-.25 2.05-1.35 1.85-2.55-.15-.95-.85-1.65-1.75-1.85-.45-.1-.95-.05-1.35.15-.35.2-.6.55-.7.95-.2.85.35 1.75 1.15 2.15.35.2.8.25 1.2.15z"
        fill="url(#banglesCatPodR)"
        stroke="#b45309"
        strokeWidth="0.4"
      />
      <circle cx="12" cy="15.35" r="1.05" className="fill-amber-400 stroke-amber-700" strokeWidth="0.35" />
    </svg>
  );
}
