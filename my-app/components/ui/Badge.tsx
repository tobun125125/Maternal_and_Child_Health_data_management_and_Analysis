import type { ReactNode } from "react";

export type BadgeTone = "pink" | "sage" | "beige" | "neutral";

const toneClasses: Record<BadgeTone, string> = {
  pink: "bg-pink-light text-pink-deep",
  sage: "bg-sage-light text-sage-deep",
  beige: "bg-beige text-brown-deep",
  neutral: "bg-cream text-ink-soft border border-line",
};

type BadgeProps = {
  tone?: BadgeTone;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Badge({ tone = "neutral", icon, children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${toneClasses[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
