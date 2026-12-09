// Shared Recharts styling so both charts read as one system.
// Series colors match the --color-chart-* tokens in app/globals.css.

export const chartColors = {
  mother: "#D0607A",
  babyWeight: "#3D9B66",
  babyHeight: "#8C6BB8",
  grid: "#F0E5E2",
  axisText: "#927F78",
  cursor: "#E5D6D1",
  surface: "#FFFFFF",
} as const;

export const axisTick = { fill: chartColors.axisText, fontSize: 12 } as const;

export const gridProps = {
  stroke: chartColors.grid,
  strokeDasharray: "4 4",
  vertical: false,
} as const;

export const cursorProps = { stroke: chartColors.cursor, strokeWidth: 1.5 } as const;

/**
 * 2px line, 8px hollow markers ringed by the surface, larger active dot.
 * The draw-in animation is off: lines and labels appear immediately (also for
 * reduced-motion users), and they don't depend on animation frames to show up.
 */
export function lineStyle(color: string) {
  return {
    stroke: color,
    strokeWidth: 2,
    isAnimationActive: false,
    dot: { r: 4, fill: chartColors.surface, stroke: color, strokeWidth: 2 },
    activeDot: { r: 6, fill: color, stroke: chartColors.surface, strokeWidth: 2 },
  };
}
