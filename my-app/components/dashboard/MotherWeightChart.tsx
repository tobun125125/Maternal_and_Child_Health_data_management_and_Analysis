"use client";

import { use } from "react";
import { browser } from "react-dom";
import { CartesianGrid, LabelList, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";

import { ChartTooltip } from "@/components/dashboard/ChartTooltip";
import { axisTick, chartColors, cursorProps, gridProps, lineStyle } from "@/components/dashboard/chart-theme";
import { formatShortDate } from "@/lib/format";
import type { WeightPoint } from "@/types/dashboard";

type LabelContentProps = {
  x?: number | string;
  y?: number | string;
  value?: unknown;
  index?: number;
};

/** Direct label on the latest reading only. */
function renderLatestLabel({ x, y, value, index }: LabelContentProps, lastIndex: number) {
  if (index !== lastIndex || typeof x !== "number" || typeof y !== "number") return null;
  return (
    // Below-left of the point: the line arrives from the upper left, so this spot stays clear.
    <text x={x - 4} y={y + 22} textAnchor="end" fill="#554844" fontSize={12} fontWeight={600}>
      {`${Number(value).toFixed(1)} kg`}
    </text>
  );
}

export function MotherWeightChart({ data }: { data: WeightPoint[] }) {
  // Recharts measures its container and generates random ids, so render in the browser only.
  use(browser("Charts are sized from the browser layout."));
  const lastIndex = data.length - 1;

  return (
    <LineChart
      responsive
      data={data}
      style={{ width: "100%", height: 260 }}
      margin={{ top: 24, right: 12, bottom: 0, left: -8 }}
      accessibilityLayer
    >
      <CartesianGrid {...gridProps} />
      <XAxis
        dataKey="date"
        tickFormatter={formatShortDate}
        tick={axisTick}
        tickLine={false}
        axisLine={{ stroke: chartColors.grid }}
        tickMargin={10}
        minTickGap={16}
      />
      <YAxis
        domain={[58, 66]}
        ticks={[58, 60, 62, 64, 66]}
        tick={axisTick}
        tickLine={false}
        axisLine={false}
        tickFormatter={(value: number) => `${value} kg`}
        width={58}
      />
      <Tooltip
        cursor={cursorProps}
        content={({ active, payload, label }) => (
          <ChartTooltip
            active={active}
            payload={payload}
            label={label}
            formatLabel={(value) => formatShortDate(String(value))}
            formatValue={(value) => `${value.toFixed(1)} kg`}
            seriesName={() => "Weight"}
          />
        )}
      />
      <Line type="monotone" dataKey="weightKg" name="Weight" {...lineStyle(chartColors.mother)}>
        <LabelList dataKey="weightKg" content={(props) => renderLatestLabel(props, lastIndex)} />
      </Line>
    </LineChart>
  );
}
