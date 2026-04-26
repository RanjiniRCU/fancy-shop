/**
 * Playful key + star charm — matches cute rubber / accessory keychains better than a plain key emoji.
 */
export default function KeychainCategoryIcon({ className = "w-7 h-7 sm:w-8 sm:h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      focusable="false"
    >
      {/* small star charm (like embossed stars on straps) */}
      <path
        d="M17.8 4.2l.35.85.9.08-.68.58.2.88-.78-.45-.78.45.2-.88-.68-.58.9-.08.35-.85z"
        className="fill-amber-400"
      />
      {/* split ring */}
      <path
        d="M9 4.25A3.75 3.75 0 1112.65 10"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="text-indigo-500"
      />
      <path
        d="M9 4.25A3.75 3.75 0 005.25 8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="text-indigo-500"
      />
      {/* key body + bit */}
      <path
        d="M12.2 9.8L14.5 12v8.25a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-indigo-500"
      />
      <path
        d="M14.5 20.25h2.75M15.75 18.5v3.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="text-indigo-500"
      />
    </svg>
  );
}
