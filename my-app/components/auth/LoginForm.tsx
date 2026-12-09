"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";

type FieldErrors = { identifier?: string; password?: string };

const inputClass =
  "h-12 w-full rounded-2xl border bg-cream/60 pl-11 text-sm text-ink placeholder:text-ink-soft/70 " +
  "transition-colors outline-none hover:border-pink-deep/30 " +
  "focus:border-pink-deep/50 focus:bg-white focus:ring-4 focus:ring-pink/70";

export function LoginForm() {
  const router = useRouter();
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [showResetHint, setShowResetHint] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const identifier = String(data.get("identifier") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const next: FieldErrors = {};
    if (!identifier) next.identifier = "Please enter your username or email.";
    if (!password) next.password = "Please enter your password.";
    setErrors(next);
    if (next.identifier || next.password) return;

    // Frontend preview only: no real authentication yet.
    setSubmitting(true);
    router.push("/dashboard");
  }

  const identifierError = `${id}-identifier-error`;
  const passwordError = `${id}-password-error`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="space-y-2">
        <label htmlFor={`${id}-identifier`} className="block text-sm font-medium text-ink">
          Username or Email
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <input
            id={`${id}-identifier`}
            name="identifier"
            type="text"
            autoComplete="username"
            placeholder="you@example.com"
            aria-invalid={errors.identifier ? true : undefined}
            aria-describedby={errors.identifier ? identifierError : undefined}
            className={`${inputClass} pr-4 ${errors.identifier ? "border-pink-deep/60" : "border-line"}`}
          />
        </div>
        {errors.identifier ? (
          <p id={identifierError} className="text-xs text-pink-deep">
            {errors.identifier}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label htmlFor={`${id}-password`} className="block text-sm font-medium text-ink">
          Password
        </label>
        <div className="relative">
          <Lock
            className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <input
            id={`${id}-password`}
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={errors.password ? passwordError : undefined}
            className={`${inputClass} pr-12 ${errors.password ? "border-pink-deep/60" : "border-line"}`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-xl text-ink-soft transition-colors hover:bg-pink-light hover:text-ink focus-visible:ring-2 focus-visible:ring-pink-deep/40 focus-visible:outline-none"
          >
            {showPassword ? (
              <EyeOff className="size-4.5" aria-hidden="true" />
            ) : (
              <Eye className="size-4.5" aria-hidden="true" />
            )}
          </button>
        </div>
        {errors.password ? (
          <p id={passwordError} className="text-xs text-pink-deep">
            {errors.password}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft select-none">
          <input
            type="checkbox"
            name="remember"
            className="size-4.5 cursor-pointer rounded accent-pink-deep focus-visible:ring-2 focus-visible:ring-pink-deep/40 focus-visible:outline-none"
          />
          Remember me
        </label>
        <button
          type="button"
          onClick={() => setShowResetHint(true)}
          className="rounded-md text-sm font-medium text-pink-deep underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:ring-2 focus-visible:ring-pink-deep/40 focus-visible:outline-none"
        >
          Forgot password?
        </button>
      </div>

      {showResetHint ? (
        <p role="status" className="rounded-2xl bg-sage-light px-4 py-3 text-xs text-sage-deep">
          Password reset will be available soon. For this preview, any username and password will
          sign you in.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-pink text-sm font-semibold text-ink shadow-soft transition-all hover:-translate-y-0.5 hover:bg-[#f4cfd8] hover:shadow-lift focus-visible:ring-4 focus-visible:ring-pink-deep/30 focus-visible:outline-none active:translate-y-0 active:bg-[#efc3ce] disabled:cursor-wait disabled:opacity-80"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4.5 animate-spin" aria-hidden="true" />
            Signing in…
          </>
        ) : (
          <>
            Log in
            <ArrowRight
              className="size-4.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </>
        )}
      </button>
    </form>
  );
}
