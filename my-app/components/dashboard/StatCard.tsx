import {
  Baby,
  HeartPulse,
  Minus,
  Ruler,
  Scale,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import type { StatId, StatItem, Tone, Trend } from "@/types/dashboard";

const icons: Record<StatId, LucideIcon> = {
  "mother-weight": Scale,
  "blood-pressure": HeartPulse,
  "baby-weight": Baby,
  "baby-height": Ruler,
};

const tones: Record<Tone, { card: string; icon: string }> = {
  pink: { card: "bg-pink-light", icon: "bg-white text-pink-deep" },
  sage: { card: "bg-sage-light", icon: "bg-white text-sage-deep" },
  beige: { card: "bg-beige/70", icon: "bg-white text-brown-deep" },
  cream: { card: "bg-white", icon: "bg-sage-light text-sage-deep" },
};

const trendIcons: Record<Trend["direction"], LucideIcon> = {
  up: TrendingUp,
  down: TrendingDown,
  steady: Minus,
};

export function StatCard({ stat }: { stat: StatItem }) {
  const Icon = icons[stat.id];
  const TrendIcon = trendIcons[stat.trend.direction];
  const tone = tones[stat.tone];

  return (
    <article
      className={`group rounded-card border border-line p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6 ${tone.card}`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-medium text-ink-soft">{stat.label}</h3>
        <span
          className={`inline-flex size-11 shrink-0 items-center justify-center rounded-2xl shadow-soft transition-transform duration-300 group-hover:scale-105 ${tone.icon}`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>

      <p className="mt-3 flex items-baseline gap-1.5">
        <span className="text-3xl font-semibold tracking-tight text-ink tabular-nums">{stat.value}</span>
        <span className="text-sm font-medium text-ink-soft">{stat.unit}</span>
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 font-medium text-ink">
          <TrendIcon className="size-3.5 text-ink-soft" aria-hidden="true" />
          {stat.trend.text}
        </span>
        <span className="text-ink-soft">{stat.note}</span>
      </div>
    </article>
  );
}
