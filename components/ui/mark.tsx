/** Raj Gupta monogram: an "R" and "G" sharing one ring. */
export function Mark({ size = 30, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14.6" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M9.4 22.6V9.6h4.7c2.4 0 3.9 1.3 3.9 3.4 0 2.1-1.5 3.4-3.9 3.4h-2.4M13.4 16.4l3.2 6.2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.2 12.2a4.4 4.4 0 1 0 .4 5.6h-3"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
