/**
 * Fine V-chain with small bell beads and a central bell + tassel — inspired by traditional gold neck chains.
 */
export default function NeckChainCategoryIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      focusable="false"
    >
      {/* left strand — link texture */}
      <path
        d="M3.8 5.5Q8.2 14.5 12 17.4"
        className="stroke-amber-600"
        strokeWidth="1.05"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="0.65 0.95"
      />
      {/* right strand */}
      <path
        d="M20.2 5.5Q15.8 14.5 12 17.4"
        className="stroke-amber-600"
        strokeWidth="1.05"
        fill="none"
        strokeLinecap="round"
        strokeDasharray="0.65 0.95"
      />
      {/* small cone beads along chain */}
      <path
        d="M7.35 9.6l0.35 1.05h-0.7l0.35-1.05zM9.55 12.9l0.35 1.05h-0.7l0.35-1.05z"
        className="fill-amber-500 stroke-amber-700"
        strokeWidth="0.2"
        strokeLinejoin="round"
      />
      <path
        d="M16.65 9.6l0.35 1.05h-0.7l0.35-1.05zM14.45 12.9l0.35 1.05h-0.7l0.35-1.05z"
        className="fill-amber-500 stroke-amber-700"
        strokeWidth="0.2"
        strokeLinejoin="round"
      />
      {/* central bell pendant */}
      <path
        d="M12 16.05l-1.85 1.35-.55 2.75h4.8l-.55-2.75-1.85-1.35z"
        className="fill-amber-400 stroke-amber-700"
        strokeWidth="0.4"
        strokeLinejoin="round"
      />
      <path
        d="M10.1 17.35h3.8"
        className="stroke-amber-600/80"
        strokeWidth="0.35"
        strokeLinecap="round"
      />
      {/* tassel */}
      <path
        d="M11.15 20.35v1.55M12 20.35v1.75M12.85 20.35v1.55"
        className="stroke-amber-700"
        strokeWidth="0.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
