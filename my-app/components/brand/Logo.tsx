type LogoProps = {
  /** Hide the wordmark and show only the mark. */
  compact?: boolean;
  className?: string;
};

/** Mark: a large heart (mother) holding a small heart (baby). */
export function LogoMark({ className = "size-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#F8DDE3" />
      <path
        d="M20 31.5s-10.5-6.3-10.5-13.4A5.6 5.6 0 0 1 20 15a5.6 5.6 0 0 1 10.5 3.1C30.5 25.2 20 31.5 20 31.5Z"
        fill="#C25B73"
        opacity="0.88"
      />
      <path
        d="M20 25.6s-4.2-2.5-4.2-5.4a2.2 2.2 0 0 1 4.2-1.2 2.2 2.2 0 0 1 4.2 1.2c0 2.9-4.2 5.4-4.2 5.4Z"
        fill="#FFF9F2"
      />
      <circle cx="29.5" cy="10.5" r="3" fill="#A8BFA3" />
    </svg>
  );
}

export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark />
      {compact ? (
        <span className="sr-only">Mother &amp; Baby Care</span>
      ) : (
        <span className="leading-tight">
          <span className="block text-base font-semibold text-ink">Mother &amp; Baby</span>
          <span className="block text-xs font-medium tracking-[0.2em] text-ink-soft uppercase">
            Care
          </span>
        </span>
      )}
    </span>
  );
}
