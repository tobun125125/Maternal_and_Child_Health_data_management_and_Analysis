import type { ComponentPropsWithoutRef, ReactNode } from "react";

type CardProps = ComponentPropsWithoutRef<"section">;

export function Card({ className = "", ...props }: CardProps) {
  return (
    <section
      className={`rounded-card border border-line bg-white shadow-soft ${className}`}
      {...props}
    />
  );
}

type CardHeaderProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  /** id for the heading, so the section can be labelled with aria-labelledby */
  titleId?: string;
  /** Let a wide action (e.g. a text badge) wrap below the title on narrow screens. */
  wrapAction?: boolean;
};

export function CardHeader({ title, description, action, titleId, wrapAction = false }: CardHeaderProps) {
  return (
    <div className={`flex items-start justify-between gap-x-4 gap-y-2 ${wrapAction ? "flex-wrap" : ""}`}>
      <div className="min-w-0">
        <h2 id={titleId} className="text-base font-semibold text-ink sm:text-lg">
          {title}
        </h2>
        {description ? <p className="mt-0.5 text-sm text-ink-soft">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
