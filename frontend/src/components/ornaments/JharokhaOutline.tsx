/**
 * Subtle line-art Jharokha architectural outline for hero framing.
 */
export function JharokhaOutline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 520"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none text-gold ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M40,510 L40,180 C40,95 150,45 260,30 C325,21 365,12 400,4 C435,12 475,21 540,30 C650,45 760,95 760,180 L760,510 Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M58,496 L58,186 C58,108 160,60 266,46 C330,37 368,28 400,20 C432,28 470,37 534,46 C640,60 742,108 742,186 L742,496 Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
