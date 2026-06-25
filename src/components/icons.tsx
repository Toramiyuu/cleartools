export function Logo({ size = 22 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-lg"
      style={{
        width: size + 10,
        height: size + 10,
        background: "linear-gradient(160deg, #6366f1, #4338ca)",
        boxShadow: "0 6px 16px -8px rgba(67,56,202,0.7)",
      }}
    >
      <svg width={size - 2} height={size - 2} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3l7 3v5c0 4.2-2.9 7.4-7 8-4.1-.6-7-3.8-7-8V6l7-3z"
          fill="rgba(255,255,255,0.16)"
        />
        <path
          d="M9.3 12.2l1.9 1.9 3.5-3.7"
          stroke="#fff"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function LockIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}
