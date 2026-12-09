import type { Metadata } from "next";
import { HeartPulse, ShieldCheck, Sparkles } from "lucide-react";

import { LoginForm } from "@/components/auth/LoginForm";
import { Logo } from "@/components/brand/Logo";
import { MotherBabyIllustration } from "@/components/illustrations/MotherBabyIllustration";

export const metadata: Metadata = {
  title: "Log in · Mother & Baby Care",
};

const highlights = [
  { icon: HeartPulse, text: "Mother and baby health in one place" },
  { icon: Sparkles, text: "Gentle reminders for every checkup" },
  { icon: ShieldCheck, text: "Your family's records, kept private" },
];

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      {/* Illustration panel (desktop) */}
      <aside className="relative hidden overflow-hidden bg-pink-light lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 size-80 rounded-full bg-pink opacity-60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 bottom-10 size-72 rounded-full bg-sage-light opacity-80 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(#e8cfd5_1px,transparent_1px)] [background-size:22px_22px] opacity-50"
        />

        <Logo className="relative" />

        <div className="relative mx-auto w-full max-w-md">
          <MotherBabyIllustration className="w-full drop-shadow-[0_24px_40px_rgba(140,118,104,0.15)]" />
        </div>

        <div className="relative max-w-md space-y-5">
          <p className="text-2xl leading-snug font-medium text-ink xl:text-3xl">
            Little moments, carefully remembered.
          </p>
          <ul className="space-y-3">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-ink-soft">
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/80 text-pink-deep shadow-soft">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Form panel */}
      <section className="relative flex flex-col bg-cream px-5 py-8 sm:px-10 lg:px-16 lg:py-12">
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 size-56 rounded-full bg-beige opacity-60 blur-3xl lg:hidden"
        />

        <div className="relative flex items-center justify-between lg:hidden">
          <Logo />
        </div>

        <div className="relative mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
          <MotherBabyIllustration className="mx-auto mb-6 w-40 sm:w-48 lg:hidden" title="" />

          <div className="rounded-card border border-line bg-white p-6 shadow-soft sm:p-9">
            <div className="mb-8 space-y-2 text-center lg:text-left">
              <h1 className="text-3xl font-semibold tracking-tight text-ink">Welcome Back</h1>
              <p className="text-sm leading-relaxed text-ink-soft">
                Take care of yourself and your little one, every step of the way.
              </p>
            </div>
            <LoginForm />
          </div>

          <p className="mt-6 text-center text-xs text-ink-soft">
            New to Mother &amp; Baby Care? Ask your clinic to create your account.
          </p>
        </div>

        <footer className="relative text-center text-xs text-ink-soft">
          © 2026 Mother &amp; Baby Care · Frontend preview with demo data only
        </footer>
      </section>
    </main>
  );
}
