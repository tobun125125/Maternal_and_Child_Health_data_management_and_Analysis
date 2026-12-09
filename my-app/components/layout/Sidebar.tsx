"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";

import { Logo } from "@/components/brand/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { demoUser } from "@/lib/mock/dashboard";
import { mainNav, secondaryNav, type NavItem } from "@/lib/navigation";

type SidebarProps = {
  /** Called after a link is followed, so the mobile drawer can close. */
  onNavigate?: () => void;
};

const itemBase =
  "group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors";
const focusRing = "focus-visible:ring-2 focus-visible:ring-pink-deep/40 focus-visible:outline-none";

function NavEntry({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;

  if (!item.available) {
    return (
      <span
        aria-disabled="true"
        title={`${item.label} is coming soon`}
        className={`${itemBase} cursor-default text-ink-soft/80`}
      >
        <Icon className="size-5 shrink-0" aria-hidden="true" />
        <span className="flex-1 truncate">{item.label}</span>
        <span className="rounded-full bg-beige px-2 py-0.5 text-[10px] font-medium tracking-wide text-brown uppercase">
          Soon
        </span>
      </span>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`${itemBase} ${focusRing} ${
        active
          ? "bg-pink text-ink shadow-soft"
          : "text-ink-soft hover:bg-pink-light hover:text-ink"
      }`}
    >
      <Icon
        className={`size-5 shrink-0 ${active ? "text-pink-deep" : "text-ink-soft group-hover:text-pink-deep"}`}
        aria-hidden="true"
      />
      <span className="flex-1 truncate">{item.label}</span>
    </Link>
  );
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="px-6 pt-7 pb-6">
        <Link href="/dashboard" onClick={onNavigate} className={`inline-flex rounded-2xl ${focusRing}`}>
          <Logo />
        </Link>
      </div>

      <nav aria-label="Main" className="flex-1 overflow-y-auto px-4">
        <p className="px-3.5 pb-2 text-[11px] font-medium tracking-[0.14em] text-ink-soft/80 uppercase">
          Menu
        </p>
        <ul className="space-y-1">
          {mainNav.map((item) => (
            <li key={item.href}>
              <NavEntry item={item} active={isActive(item.href)} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>

        <div className="my-5 border-t border-line" />

        <ul className="space-y-1">
          {secondaryNav.map((item) => (
            <li key={item.href}>
              <NavEntry item={item} active={isActive(item.href)} onNavigate={onNavigate} />
            </li>
          ))}
          <li>
            <Link
              href="/login"
              onClick={onNavigate}
              className={`${itemBase} ${focusRing} text-ink-soft hover:bg-pink-light hover:text-ink`}
            >
              <LogOut className="size-5 shrink-0 group-hover:text-pink-deep" aria-hidden="true" />
              <span className="flex-1">Logout</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="p-4">
        <div className="flex items-center gap-3 rounded-2xl bg-cream p-3">
          <Avatar initials={demoUser.initials} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">{demoUser.name}</p>
            <p className="truncate text-xs text-ink-soft">{demoUser.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
