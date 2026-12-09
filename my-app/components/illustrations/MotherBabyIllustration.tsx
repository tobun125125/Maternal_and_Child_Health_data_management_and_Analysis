type MotherBabyIllustrationProps = {
  className?: string;
  /** Accessible description. Pass an empty string when the image is purely decorative. */
  title?: string;
  /** Draw the soft round backdrop behind the figures. */
  backdrop?: boolean;
};

const SKIN = "#F6DACA";
const SKIN_SHADE = "#EFC7B3";
const HAIR = "#8C7668";
const INK = "#554844";
const BLUSH = "#F2B3C1";

/** Original pastel illustration of a mother cradling her baby. */
export function MotherBabyIllustration({
  className = "",
  title = "A mother gently cradling her sleeping baby",
  backdrop = true,
}: MotherBabyIllustrationProps) {
  const decorative = title === "";
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
    >
      {backdrop ? (
        <>
          <circle cx="200" cy="210" r="170" fill="#FCECEF" />
          <circle cx="200" cy="210" r="132" fill="#F8DDE3" opacity="0.55" />
        </>
      ) : null}

      {/* Leaves */}
      <g fill="#A8BFA3">
        <path d="M70 300c-8-34 10-62 42-70-2 32-16 58-42 70Z" />
        <path d="M58 262c-20-20-20-48-2-66 10 24 10 46 2 66Z" opacity="0.7" />
        <path d="M330 300c8-34-10-62-42-70 2 32 16 58 42 70Z" opacity="0.85" />
      </g>
      <path d="M70 300c10-22 24-44 42-70M58 262c-2-22 0-44-2-66M330 300c-10-22-24-44-42-70" stroke="#EAF0E6" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Mother: hair behind */}
      <ellipse cx="200" cy="140" rx="54" ry="58" fill={HAIR} />
      <circle cx="200" cy="80" r="21" fill={HAIR} />
      <path d="M185 72c8-6 22-6 30 0" stroke="#A68F80" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* Neck and body */}
      <rect x="187" y="168" width="26" height="24" rx="10" fill={SKIN_SHADE} />
      <path d="M112 340c0-92 36-146 88-152 52 6 88 60 88 152Z" fill="#FFFFFF" />
      <path d="M118 340c2-86 36-138 82-144 46 6 80 58 82 144Z" fill="#F8DDE3" />
      <path d="M178 192c8 12 36 12 44 0" stroke="#EDBFCA" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Baby bundle */}
      <g transform="rotate(-16 214 252)">
        <ellipse cx="214" cy="252" rx="70" ry="38" fill="#A8BFA3" />
        <ellipse cx="204" cy="256" rx="52" ry="26" fill="#EAF0E6" />
        <path d="M168 252c18 8 50 10 74 0" stroke="#C9D8C4" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
      {/* Baby head */}
      <circle cx="262" cy="226" r="25" fill={SKIN} />
      <path d="M238 222a25 25 0 0 1 48-6c-14-6-32-4-48 6Z" fill="#EAF0E6" />
      <circle cx="262" cy="200" r="5" fill="#EAF0E6" />
      <path d="M251 232q4 3 8 0M266 230q4 3 8 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="250" cy="240" r="4" fill={BLUSH} opacity="0.8" />
      <circle cx="276" cy="237" r="4" fill={BLUSH} opacity="0.8" />

      {/* Mother's arm cradling the baby */}
      <path
        d="M132 262c22 42 108 50 150 6 4 16-6 34-34 44-40 14-90 6-116-50Z"
        fill={SKIN_SHADE}
      />
      <path d="M128 250c4 6 8 12 14 18" stroke="#F8DDE3" strokeWidth="14" strokeLinecap="round" />

      {/* Mother: face */}
      <circle cx="200" cy="140" r="41" fill={SKIN} />
      <path d="M159 140c-2-40 78-48 84-6-14-18-40-24-64-12-10 5-16 11-20 18Z" fill={HAIR} />
      <path d="M180 146q7 6 14 0M206 146q7 6 14 0" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="178" cy="158" r="6.5" fill={BLUSH} opacity="0.75" />
      <circle cx="222" cy="158" r="6.5" fill={BLUSH} opacity="0.75" />
      <path d="M192 163q8 7 16 0" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Floating hearts */}
      <g fill="#E8A5B4">
        <path d="M300 112s-14-8-14-17a7 7 0 0 1 14-3 7 7 0 0 1 14 3c0 9-14 17-14 17Z" />
        <path d="M110 120s-9-5-9-11a4.5 4.5 0 0 1 9-2 4.5 4.5 0 0 1 9 2c0 6-9 11-9 11Z" opacity="0.7" />
        <path d="M332 168s-6-3.5-6-7.5a3 3 0 0 1 6-1.4 3 3 0 0 1 6 1.4c0 4-6 7.5-6 7.5Z" opacity="0.6" />
      </g>
      <g fill="#F2E9DF">
        <circle cx="92" cy="176" r="5" />
        <circle cx="318" cy="250" r="4" />
        <circle cx="124" cy="84" r="3" />
      </g>
    </svg>
  );
}
