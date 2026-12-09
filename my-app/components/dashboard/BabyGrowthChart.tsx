"use client";

import { use } from "react";
import { browser } from "react-dom";
import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";

import { ChartTooltip } from "@/components/dashboard/ChartTooltip";
import { axisTick, chartColors, cursorProps, gridProps, lineStyle } from "@/components/dashboard/chart-theme";
import {
  formatAge,
  growthMeasures,
  type GrowthMeasure,
} from "@/components/dashboard/baby-growth-config";
import type { GrowthPoint } from "@/types/dashboard";

function GrowthPanel({ data, measure }: { data: GrowthPoint[]; measure: GrowthMeasure }) {
  const config = growthMeasures[measure];
  const latest = data[data.length - 1];

  return (
    <figure className="min-w-0 rounded-2xl bg-cream/60 p-3 pt-4 sm:p-4">
      <figcaption className="flex items-baseline justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
          <span aria-hidden="true" className="size-2.5 rounded-full" style={{ backgroundColor: config.color }} />
          {config.title}
        </span>
        <span className="text-xs text-ink-soft">
          Now{" "}
          <span className="font-semibold text-ink tabular-nums">
            {latest[measure].toFixed(config.decimals)} {config.unit}
          </span>
        </span>
      </figcaption>

      <LineChart
        responsive
        data={data}
        syncId="baby-growth"
        style={{ width: "100%", height: 200 }}
        margin={{ top: 16, right: 8, bottom: 0, left: -12 }}
        accessibilityLayer
      >
        <CartesianGrid {...gridProps} />
        <XAxis
          dataKey="ageMonths"
          type="number"
          domain={[0, 3]}
          ticks={[0, 1, 2, 3]}
          tickFormatter={formatAge}
          tick={axisTick}
          tickLine={false}
          axisLine={{ stroke: chartColors.grid }}
          tickMargin={10}
        />
        <YAxis
          domain={config.domain}
          ticks={config.ticks}
          tick={axisTick}
          tickLine={false}
          axisLine={false}
          width={52}
          tickFormatter={(value: number) => `${value} ${config.unit}`}
        />
        <Tooltip
          cursor={cursorProps}
          content={({ active, payload, label }) => (
            <ChartTooltip
              active={active}
              payload={payload}
              label={label}
              formatLabel={(value) => `Age: ${formatAge(Number(value))}`}
              formatValue={(value) => `${value.toFixed(config.decimals)} ${config.unit}`}
              seriesName={() => config.title}
            />
          )}
        />
        <Line type="monotone" dataKey={measure} name={config.title} {...lineStyle(config.color)} />
      </LineChart>
    </figure>
  );
}

/**
 * Weight and height have different units, so they are drawn as two panels with
 * their own axes (synced hover) instead of one chart with two y-axes.
 */
export function BabyGrowthChart({ data }: { data: GrowthPoint[] }) {
  // Recharts measures its container and generates random ids, so render in the browser only.
  use(browser("Charts are sized from the browser layout."));
  return (
    <div className="grid min-w-0 gap-3 sm:grid-cols-2">
      <GrowthPanel data={data} measure="weightKg" />
      <GrowthPanel data={data} measure="heightCm" />
    </div>
  );
}
