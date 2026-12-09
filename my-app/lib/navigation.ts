import {
  Baby,
  CalendarDays,
  FileBarChart,
  HeartPulse,
  History,
  LayoutDashboard,
  Settings,
  Syringe,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** False until the page is built; rendered as "Coming soon". */
  available: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, available: true },
  { label: "Mother Health", href: "/mother-health", icon: HeartPulse, available: false },
  { label: "Baby Health", href: "/baby-health", icon: Baby, available: false },
  { label: "Growth Tracking", href: "/growth-tracking", icon: TrendingUp, available: false },
  { label: "Vaccination", href: "/vaccination", icon: Syringe, available: false },
  { label: "Appointment", href: "/appointments", icon: CalendarDays, available: false },
  { label: "Health History", href: "/health-history", icon: History, available: false },
  { label: "Reports", href: "/reports", icon: FileBarChart, available: false },
];

export const secondaryNav: NavItem[] = [
  { label: "Settings", href: "/settings", icon: Settings, available: false },
];

/** Title shown in the top bar for a given pathname. */
export function pageTitleFor(pathname: string): string {
  const item = [...mainNav, ...secondaryNav].find((nav) => pathname.startsWith(nav.href));
  return item?.label ?? "Dashboard";
}
