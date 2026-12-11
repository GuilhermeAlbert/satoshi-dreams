export function HoodMark({ className = "size-12" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 64 72"
      fill="none"
    >
      <path
        d="M32 3C21 8 9 26 6 43 3 56 14 64 32 69c18-5 29-13 26-26C55 26 43 8 32 3Z"
        fill="#faf6ef"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M32 24C21 24 12 34 12 44c0 9 9 16 20 20 11-4 20-11 20-20 0-10-9-20-20-20Z"
        fill="currentColor"
      />
      <path
        d="M14 32c5-10 12-17 18-22 6 5 13 12 18 22"
        stroke="#b79862"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
