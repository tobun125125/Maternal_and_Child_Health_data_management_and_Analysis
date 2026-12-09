import { Baby, CalendarClock, CheckCircle2, Clock, HeartPulse, MapPin, RefreshCw } from "lucide-react";

import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Card, CardHeader } from "@/components/ui/Card";
import { dateChip, formatLongDate, formatTime } from "@/lib/format";
import type { Appointment, AppointmentStatus } from "@/types/dashboard";

const statusStyle: Record<AppointmentStatus, { label: string; tone: BadgeTone; icon: typeof Clock }> = {
  confirmed: { label: "Confirmed", tone: "sage", icon: CheckCircle2 },
  pending: { label: "Pending", tone: "beige", icon: Clock },
  rescheduled: { label: "Rescheduled", tone: "pink", icon: RefreshCw },
};

export function UpcomingAppointments({ appointments }: { appointments: Appointment[] }) {
  return (
    <Card aria-labelledby="appointments-heading" className="p-5 sm:p-6">
      <CardHeader
        titleId="appointments-heading"
        title="Upcoming Appointments"
        description={`${appointments.length} scheduled visits`}
        action={
          <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-pink-light text-pink-deep">
            <CalendarClock className="size-5" aria-hidden="true" />
          </span>
        }
      />

      <ul className="mt-5 space-y-3">
        {appointments.map((appointment) => {
          const chip = dateChip(appointment.dateTime);
          const status = statusStyle[appointment.status];
          const StatusIcon = status.icon;
          const ForIcon = appointment.for === "baby" ? Baby : HeartPulse;
          return (
            <li
              key={appointment.id}
              className="group flex items-center gap-4 rounded-2xl border border-line p-3.5 transition-colors hover:bg-cream sm:p-4"
            >
              <div
                className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl ${
                  appointment.for === "baby" ? "bg-sage-light text-sage-deep" : "bg-pink-light text-pink-deep"
                }`}
              >
                <span className="text-[11px] font-medium uppercase">{chip.month}</span>
                <span className="text-lg leading-none font-semibold text-ink">{chip.day}</span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 truncate text-sm font-semibold text-ink">
                  <ForIcon className="size-4 shrink-0 text-ink-soft" aria-hidden="true" />
                  <span className="truncate">{appointment.title}</span>
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-ink-soft">
                  <span>
                    <time dateTime={appointment.dateTime}>{formatLongDate(appointment.dateTime)}</time>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3.5" aria-hidden="true" />
                    {formatTime(appointment.dateTime)}
                  </span>
                  <span className="inline-flex min-w-0 items-center gap-1">
                    <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{appointment.location}</span>
                  </span>
                </p>
                <span className="mt-2 block sm:hidden">
                  <Badge tone={status.tone} icon={<StatusIcon className="size-3.5" aria-hidden="true" />}>
                    {status.label}
                  </Badge>
                </span>
              </div>

              {/* Wrapper controls visibility; Badge sets its own display. */}
              <span className="hidden shrink-0 sm:block">
                <Badge tone={status.tone} icon={<StatusIcon className="size-3.5" aria-hidden="true" />}>
                  {status.label}
                </Badge>
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
