type AvatarProps = {
  initials: string;
  size?: "sm" | "md";
  className?: string;
};

const sizes = {
  sm: "size-9 text-xs",
  md: "size-11 text-sm",
};

/** Initials avatar on a soft pink-to-beige fill. */
export function Avatar({ initials, size = "md", className = "" }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-linear-to-br from-pink to-beige font-semibold text-brown-deep ring-2 ring-white ${sizes[size]} ${className}`}
    >
      {initials}
    </span>
  );
}
