import { Table2 } from "lucide-react";
import { Suspense, type ReactNode } from "react";

import { Card, CardHeader } from "@/components/ui/Card";

export type ChartTable = {
  caption: string;
  columns: string[];
  rows: (string | number)[][];
};

type ChartCardProps = {
  id: string;
  title: string;
  description: string;
  action?: ReactNode;
  legend?: ReactNode;
  table: ChartTable;
  /** Placeholder shown until the chart renders in the browser; match the chart's height. */
  fallback: ReactNode;
  children: ReactNode;
};

/** Card wrapper for a chart, with an expandable data table for screen readers and print. */
export function ChartCard({ id, title, description, action, legend, table, fallback, children }: ChartCardProps) {
  const headingId = `${id}-heading`;
  return (
    <Card aria-labelledby={headingId} className="flex min-w-0 flex-col p-5 sm:p-6">
      <CardHeader titleId={headingId} title={title} description={description} action={action} wrapAction />
      {legend ? <div className="mt-4">{legend}</div> : null}
      <div className="mt-4 min-w-0 flex-1">
        <Suspense fallback={fallback}>{children}</Suspense>
      </div>

      <details className="group mt-4 border-t border-line pt-3">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md text-xs font-medium text-ink-soft transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-pink-deep/40 focus-visible:outline-none">
          <Table2 className="size-3.5" aria-hidden="true" />
          <span className="group-open:hidden">Show data table</span>
          <span className="hidden group-open:inline">Hide data table</span>
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">{table.caption}</caption>
            <thead>
              <tr className="border-b border-line text-ink-soft">
                {table.columns.map((column) => (
                  <th key={column} scope="col" className="py-2 pr-4 font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-ink tabular-nums">
              {table.rows.map((row) => (
                <tr key={String(row[0])} className="border-b border-line/60 last:border-0">
                  {row.map((cell, index) => (
                    <td key={index} className="py-1.5 pr-4">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </Card>
  );
}

/** Legend entry: a short line swatch plus a text label in text ink. */
export function LegendItem({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium text-ink">
      <span aria-hidden="true" className="relative inline-block h-0.5 w-5 rounded-full" style={{ backgroundColor: color }}>
        <span
          className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-white"
          style={{ borderColor: color }}
        />
      </span>
      {label}
    </span>
  );
}

/** Soft pulsing block used as a chart placeholder. */
export function ChartSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-2xl bg-linear-to-b from-cream to-pink-light/40 ${className}`}
    />
  );
}
