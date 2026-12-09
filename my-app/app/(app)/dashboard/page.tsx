import type { Metadata } from "next";
import { TrendingDown } from "lucide-react";

import { babyGrowthLegend, formatAge } from "@/components/dashboard/baby-growth-config";
import { BabyGrowthChart } from "@/components/dashboard/BabyGrowthChart";
import { ChartCard, ChartSkeleton, LegendItem } from "@/components/dashboard/ChartCard";
import { MotherWeightChart } from "@/components/dashboard/MotherWeightChart";
import { RecentActivities } from "@/components/dashboard/RecentActivities";
import { StatCard } from "@/components/dashboard/StatCard";
import { UpcomingAppointments } from "@/components/dashboard/UpcomingAppointments";
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { Badge } from "@/components/ui/Badge";
import { formatLongDate, formatShortDate, formatTime } from "@/lib/format";
import {
  babyGrowthSeries,
  healthStats,
  motherWeightSeries,
  recentActivities,
  upcomingAppointments,
} from "@/lib/mock/dashboard";

export const metadata: Metadata = {
  title: "Dashboard · Mother & Baby Care",
};

export default function DashboardPage() {
  const nextAppointment = upcomingAppointments[0];
  const firstWeight = motherWeightSeries[0].weightKg;
  const lastWeight = motherWeightSeries[motherWeightSeries.length - 1].weightKg;
  const weightChange = (lastWeight - firstWeight).toFixed(1).replace("-", "−");

  return (
    <div className="space-y-6 lg:space-y-8">
      <WelcomeBanner
        nextCheckup={`${formatLongDate(nextAppointment.dateTime)}, ${formatTime(nextAppointment.dateTime)}`}
      />

      <section aria-label="Health summary">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-4">
          {healthStats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:gap-6 xl:grid-cols-2">
        <ChartCard
          id="mother-weight"
          title="Mother's Weight Tracking"
          description="Postpartum weight, every two weeks · demo data"
          action={
            <Badge tone="pink" icon={<TrendingDown className="size-3.5" aria-hidden="true" />}>
              {weightChange} kg in 3 months
            </Badge>
          }
          fallback={<ChartSkeleton className="h-[260px]" />}
          table={{
            caption: "Mother's weight by date (demo data)",
            columns: ["Date", "Weight (kg)"],
            rows: motherWeightSeries.map((point) => [formatShortDate(point.date), point.weightKg.toFixed(1)]),
          }}
        >
          <MotherWeightChart data={motherWeightSeries} />
        </ChartCard>

        <ChartCard
          id="baby-growth"
          title="Baby Growth Tracking"
          description="Weight and height from birth to 3 months · demo data"
          legend={
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {babyGrowthLegend.map((item) => (
                <LegendItem key={item.key} color={item.color} label={item.label} />
              ))}
            </div>
          }
          fallback={
            <div className="grid gap-3 sm:grid-cols-2">
              <ChartSkeleton className="h-[252px] sm:h-[260px]" />
              <ChartSkeleton className="h-[252px] sm:h-[260px]" />
            </div>
          }
          table={{
            caption: "Baby's weight and height by age (demo data)",
            columns: ["Age", "Weight (kg)", "Height (cm)"],
            rows: babyGrowthSeries.map((point) => [
              formatAge(point.ageMonths),
              point.weightKg.toFixed(1),
              point.heightCm.toFixed(1),
            ]),
          }}
        >
          <BabyGrowthChart data={babyGrowthSeries} />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:gap-6 xl:grid-cols-2">
        <UpcomingAppointments appointments={upcomingAppointments} />
        <RecentActivities activities={recentActivities} />
      </div>
    </div>
  );
}
