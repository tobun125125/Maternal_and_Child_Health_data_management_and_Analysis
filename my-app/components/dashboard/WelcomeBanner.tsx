import { CalendarHeart } from "lucide-react";

import { MotherBabyIllustration } from "@/components/illustrations/MotherBabyIllustration";
import { DemoNotice } from "@/components/ui/DemoNotice";

type WelcomeBannerProps = {
  nextCheckup: string;
};

export function WelcomeBanner({ nextCheckup }: WelcomeBannerProps) {
  return (
    <section
      aria-labelledby="welcome-heading"
      className="relative overflow-hidden rounded-card border border-line bg-linear-to-br from-pink-light via-white to-sage-light shadow-soft"
    >
      <div
        aria-hidden="true"
        className="absolute -top-16 right-40 size-48 rounded-full bg-pink opacity-50 blur-3xl"
      />
      <div className="relative flex items-center gap-6 p-6 sm:p-8">
        <div className="min-w-0 flex-1 space-y-3">
          <DemoNotice />
          <h2 id="welcome-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Hello, Mom! <span className="text-pink-deep">♡</span>
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
            Another beautiful day to take care of yourself and your little one.
          </p>
          <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded-2xl bg-white/80 px-3.5 py-2 text-sm text-ink shadow-soft">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <CalendarHeart className="size-4.5 text-pink-deep" aria-hidden="true" />
              Next checkup:
            </span>
            <span className="font-medium">{nextCheckup}</span>
          </p>
        </div>
        <MotherBabyIllustration
          className="hidden w-44 shrink-0 sm:block lg:w-52"
          title=""
        />
      </div>
    </section>
  );
}
