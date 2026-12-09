import { Info } from "lucide-react";

type DemoNoticeProps = {
  className?: string;
  children?: string;
};

/** Marks figures on screen as demonstration data, not a medical record. */
export function DemoNotice({
  className = "",
  children = "Demo data for preview only — not a real medical record",
}: DemoNoticeProps) {
  return (
    <p
      className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3 py-1 text-xs text-ink-soft ${className}`}
    >
      <Info className="size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}
