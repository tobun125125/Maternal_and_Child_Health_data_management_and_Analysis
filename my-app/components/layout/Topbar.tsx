"use client";

import { usePathname } from "next/navigation";
import type { Ref } from "react";
import { Bell, Menu, Search } from "lucide-react";

import { Avatar } from "@/components/ui/Avatar";
import { demoUser } from "@/lib/mock/dashboard";
import { pageTitleFor } from "@/lib/navigation";

type TopbarProps = {
  onOpenMenu: () => void;
  menuOpen: boolean;
  menuButtonRef?: Ref<HTMLButtonElement>;
};

const iconButton =
  "relative inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-white text-ink-soft transition-colors hover:bg-pink-light hover:text-ink focus-visible:ring-2 focus-visible:ring-pink-deep/40 focus-visible:outline-none active:bg-pink";

export function Topbar({ onOpenMenu, menuOpen, menuButtonRef }: TopbarProps) {
  const title = pageTitleFor(usePathname());

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream/85 backdrop-blur-md">
      <div className="flex h-18 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={onOpenMenu}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-sidebar"
          className={`${iconButton} lg:hidden`}
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>

        <h1 className="min-w-0 flex-1 truncate text-lg font-semibold text-ink sm:text-xl">{title}</h1>

        <form role="search" onSubmit={(event) => event.preventDefault()} className="hidden md:block">
          <label className="relative block">
            <span className="sr-only">Search health records</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-ink-soft"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search records, appointments…"
              className="h-11 w-56 rounded-2xl border border-line bg-white pr-4 pl-10 text-sm text-ink transition-all outline-none placeholder:text-ink-soft/70 hover:border-pink-deep/30 focus:w-72 focus:border-pink-deep/50 focus:ring-4 focus:ring-pink/70 lg:w-64 xl:w-80 xl:focus:w-96"
            />
          </label>
        </form>

        <button type="button" aria-label="Search" className={`${iconButton} md:hidden`}>
          <Search className="size-5" aria-hidden="true" />
        </button>

        <button type="button" aria-label="Notifications, 2 unread" className={iconButton}>
          <Bell className="size-5" aria-hidden="true" />
          <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-pink-deep ring-2 ring-white" />
        </button>

        <div className="flex items-center gap-3 sm:border-l sm:border-line sm:pl-3">
          <Avatar initials={demoUser.initials} size="sm" />
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold text-ink">{demoUser.firstName}</p>
            <p className="text-xs text-ink-soft">Mother</p>
          </div>
        </div>
      </div>
    </header>
  );
}
