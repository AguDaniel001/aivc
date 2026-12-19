export function LongArrow({ className = 'h-3 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 12"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M0 6h26M21 1l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
