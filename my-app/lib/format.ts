// Formats ISO date strings by reading their parts directly, so the output is the
// same on the server and in the browser regardless of time zone.

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Parts = { year: number; month: number; day: number; hour: number; minute: number };

function parse(iso: string): Parts {
  const [datePart, timePart = "00:00"] = iso.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  return { year, month, day, hour, minute };
}

/** "Dec 15" */
export function formatShortDate(iso: string): string {
  const { month, day } = parse(iso);
  return `${MONTHS[month - 1]} ${day}`;
}

/** "Tue, Dec 15, 2026" */
export function formatLongDate(iso: string): string {
  const { year, month, day } = parse(iso);
  // Day of week from a UTC date, so the local time zone can't shift it.
  const weekday = WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return `${weekday}, ${MONTHS[month - 1]} ${day}, ${year}`;
}

/** "9:30 AM" */
export function formatTime(iso: string): string {
  const { hour, minute } = parse(iso);
  const period = hour >= 12 ? "PM" : "AM";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${String(minute).padStart(2, "0")} ${period}`;
}

/** "Dec 10 · 8:15 AM" */
export function formatDateTime(iso: string): string {
  return `${formatShortDate(iso)} · ${formatTime(iso)}`;
}

/** Day and short month for a calendar chip: { day: "15", month: "Dec" } */
export function dateChip(iso: string): { day: string; month: string } {
  const { month, day } = parse(iso);
  return { day: String(day), month: MONTHS[month - 1] };
}
