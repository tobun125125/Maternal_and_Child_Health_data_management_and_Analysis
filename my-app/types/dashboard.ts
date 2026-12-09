export type Tone = "pink" | "sage" | "beige" | "cream";

export type StatId = "mother-weight" | "blood-pressure" | "baby-weight" | "baby-height";

export type Trend = {
  direction: "up" | "down" | "steady";
  text: string;
};

export type StatItem = {
  id: StatId;
  label: string;
  value: string;
  unit: string;
  tone: Tone;
  trend: Trend;
  note: string;
};

export type WeightPoint = {
  /** ISO date, e.g. "2026-07-01" */
  date: string;
  weightKg: number;
};

export type GrowthPoint = {
  /** Baby's age in months */
  ageMonths: number;
  weightKg: number;
  heightCm: number;
};

export type AppointmentStatus = "confirmed" | "pending" | "rescheduled";

export type Appointment = {
  id: string;
  title: string;
  for: "mother" | "baby";
  /** ISO date-time in local time, e.g. "2026-12-15T09:30" */
  dateTime: string;
  location: string;
  status: AppointmentStatus;
};

export type ActivityKind = "mother-weight" | "baby-height" | "vaccination" | "health-record";

export type Activity = {
  id: string;
  kind: ActivityKind;
  title: string;
  detail: string;
  /** ISO date-time */
  at: string;
};
