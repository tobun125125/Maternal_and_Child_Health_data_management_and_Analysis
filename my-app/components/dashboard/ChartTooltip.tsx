"use client";

type TooltipEntry = {
  value?: unknown;
  color?: string;
  stroke?: string;
  dataKey?: unknown;
  name?: unknown;
};

type ChartTooltipProps = {
  active?: boolean;
  payload?: ReadonlyArray<TooltipEntry>;
  label?: string | number;
  formatLabel: (label: string | number) => string;
  formatValue: (value: number, dataKey: string) => string;
  seriesName: (dataKey: string) => string;
};

/** Soft card tooltip. Values use text ink; the colored dot carries series identity. */
export function ChartTooltip({ active, payload, label, formatLabel, formatValue, seriesName }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0 || label === undefined) return null;

  return (
    <div className="min-w-36 rounded-2xl border border-line bg-white px-3.5 py-2.5 text-xs shadow-lift">
      <p className="mb-1.5 font-medium text-ink-soft">{formatLabel(label)}</p>
      <ul className="space-y-1">
        {payload.map((entry) => {
          const key = String(entry.dataKey);
          const value = typeof entry.value === "number" ? entry.value : Number(entry.value);
          return (
            <li key={key} className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 text-ink-soft">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: entry.stroke ?? entry.color }}
                />
                {seriesName(key)}
              </span>
              <span className="font-semibold text-ink tabular-nums">{formatValue(value, key)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
