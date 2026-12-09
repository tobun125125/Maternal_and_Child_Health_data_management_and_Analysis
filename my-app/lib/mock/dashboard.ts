// Demonstration data only. These are not real medical records.
import type {
  Activity,
  Appointment,
  GrowthPoint,
  StatItem,
  WeightPoint,
} from "@/types/dashboard";

export const demoUser = {
  name: "Sarah Johnson",
  firstName: "Sarah",
  role: "Mother · Baby Emma, 3 months",
  initials: "SJ",
};

export const healthStats: StatItem[] = [
  {
    id: "mother-weight",
    label: "Mother's Weight",
    value: "60",
    unit: "kg",
    tone: "pink",
    trend: { direction: "down", text: "−1.2 kg since last month" },
    note: "Updated today",
  },
  {
    id: "blood-pressure",
    label: "Blood Pressure",
    value: "120/80",
    unit: "mmHg",
    tone: "beige",
    trend: { direction: "steady", text: "Within normal range" },
    note: "Checked 2 days ago",
  },
  {
    id: "baby-weight",
    label: "Baby's Weight",
    value: "5.2",
    unit: "kg",
    tone: "sage",
    trend: { direction: "up", text: "+0.6 kg this month" },
    note: "Updated 3 days ago",
  },
  {
    id: "baby-height",
    label: "Baby's Height",
    value: "58",
    unit: "cm",
    tone: "cream",
    trend: { direction: "up", text: "+3 cm this month" },
    note: "Updated 3 days ago",
  },
];

/** Mother's postpartum weight, recorded every two weeks. */
export const motherWeightSeries: WeightPoint[] = [
  { date: "2026-09-10", weightKg: 64.2 },
  { date: "2026-09-24", weightKg: 63.1 },
  { date: "2026-10-08", weightKg: 62.4 },
  { date: "2026-10-22", weightKg: 61.7 },
  { date: "2026-11-05", weightKg: 61.2 },
  { date: "2026-11-19", weightKg: 60.8 },
  { date: "2026-12-03", weightKg: 60.4 },
  { date: "2026-12-10", weightKg: 60.0 },
];

/** Baby's growth from birth to 3 months. */
export const babyGrowthSeries: GrowthPoint[] = [
  { ageMonths: 0, weightKg: 3.2, heightCm: 50 },
  { ageMonths: 0.5, weightKg: 3.5, heightCm: 51.5 },
  { ageMonths: 1, weightKg: 4.0, heightCm: 53 },
  { ageMonths: 1.5, weightKg: 4.3, heightCm: 54.2 },
  { ageMonths: 2, weightKg: 4.6, heightCm: 55 },
  { ageMonths: 2.5, weightKg: 4.9, heightCm: 56.6 },
  { ageMonths: 3, weightKg: 5.2, heightCm: 58 },
];

export const upcomingAppointments: Appointment[] = [
  {
    id: "apt-1",
    title: "Mother's postnatal checkup",
    for: "mother",
    dateTime: "2026-12-15T09:30",
    location: "Women's Health Clinic, Room 204",
    status: "confirmed",
  },
  {
    id: "apt-2",
    title: "Baby vaccination (4-month)",
    for: "baby",
    dateTime: "2026-12-22T10:00",
    location: "Well-Baby Clinic",
    status: "pending",
  },
  {
    id: "apt-3",
    title: "Child development follow-up",
    for: "baby",
    dateTime: "2027-01-08T14:00",
    location: "Pediatrics, Building B",
    status: "rescheduled",
  },
];

export const recentActivities: Activity[] = [
  {
    id: "act-1",
    kind: "mother-weight",
    title: "Mother's weight updated",
    detail: "60.0 kg recorded",
    at: "2026-12-10T08:15",
  },
  {
    id: "act-2",
    kind: "baby-height",
    title: "Baby's height recorded",
    detail: "58 cm at 3 months",
    at: "2026-12-07T16:40",
  },
  {
    id: "act-3",
    kind: "health-record",
    title: "Health information recorded",
    detail: "Blood pressure 120/80 mmHg",
    at: "2026-12-08T09:20",
  },
  {
    id: "act-4",
    kind: "vaccination",
    title: "Vaccination history updated",
    detail: "2-month vaccines marked complete",
    at: "2026-12-05T11:05",
  },
];
