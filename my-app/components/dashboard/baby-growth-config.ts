import { chartColors } from "@/components/dashboard/chart-theme";

export type GrowthMeasure = "weightKg" | "heightCm";

export type GrowthMeasureConfig = {
  title: string;
  unit: string;
  color: string;
  domain: [number, number];
  ticks: number[];
  decimals: number;
};

export const growthMeasures: Record<GrowthMeasure, GrowthMeasureConfig> = {
  weightKg: {
    title: "Weight",
    unit: "kg",
    color: chartColors.babyWeight,
    domain: [3, 6],
    ticks: [3, 4, 5, 6],
    decimals: 1,
  },
  heightCm: {
    title: "Height",
    unit: "cm",
    color: chartColors.babyHeight,
    domain: [48, 60],
    ticks: [48, 52, 56, 60],
    decimals: 1,
  },
};

export const babyGrowthLegend = (Object.keys(growthMeasures) as GrowthMeasure[]).map((key) => ({
  key,
  color: growthMeasures[key].color,
  label: `${growthMeasures[key].title} (${growthMeasures[key].unit})`,
}));

export function formatAge(months: number): string {
  if (months === 0) return "Birth";
  return `${months} mo`;
}
