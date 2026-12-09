import { ClipboardList, Ruler, Scale, Stethoscope, Syringe, type LucideIcon } from "lucide-react";

import { Card, CardHeader } from "@/components/ui/Card";
import { formatDateTime } from "@/lib/format";
import type { Activity, ActivityKind } from "@/types/dashboard";

const kindStyle: Record<ActivityKind, { icon: LucideIcon; className: string }> = {
  "mother-weight": { icon: Scale, className: "bg-pink-light text-pink-deep" },
  "baby-height": { icon: Ruler, className: "bg-sage-light text-sage-deep" },
  vaccination: { icon: Syringe, className: "bg-sage-light text-sage-deep" },
  "health-record": { icon: Stethoscope, className: "bg-beige text-brown-deep" },
};

export function RecentActivities({ activities }: { activities: Activity[] }) {
  // ISO strings sort chronologically; newest first.
  const sorted = [...activities].sort((a, b) => b.at.localeCompare(a.at));

  return (
    <Card aria-labelledby="activities-heading" className="p-5 sm:p-6">
      <CardHeader
        titleId="activities-heading"
        title="Recent Activities"
        description="Latest updates to your health records"
        action={
          <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-beige text-brown-deep">
            <ClipboardList className="size-5" aria-hidden="true" />
          </span>
        }
      />

      <ol className="mt-5">
        {sorted.map((activity, index) => {
          const style = kindStyle[activity.kind];
          const Icon = style.icon;
          const last = index === sorted.length - 1;
          return (
            <li key={activity.id} className="relative flex gap-4 pb-5 last:pb-0">
              {!last ? (
                <span aria-hidden="true" className="absolute top-11 bottom-1 left-5 w-px bg-line" />
              ) : null}
              <span
                className={`relative inline-flex size-10 shrink-0 items-center justify-center rounded-2xl ${style.className}`}
              >
                <Icon className="size-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <p className="text-sm font-semibold text-ink">{activity.title}</p>
                  <time dateTime={activity.at} className="text-xs whitespace-nowrap text-ink-soft">
                    {formatDateTime(activity.at)}
                  </time>
                </div>
                <p className="mt-0.5 text-sm text-ink-soft">{activity.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
