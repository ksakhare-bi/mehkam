/**
 * Quarter-circle subtle floral corner flourish for CTA bands & featured cards.
 */
export function FloralCorner({
  position = "top-left",
  className = "",
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const rotateClass =
    position === "top-right"
      ? "rotate-90"
      : position === "bottom-right"
      ? "rotate-180"
      : position === "bottom-left"
      ? "-rotate-90"
      : "";

  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className={`pointer-events-none text-gold opacity-65 ${rotateClass} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M2 46V18C2 9.163 9.163 2 18 2h28"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M10 34C10 20.745 20.745 10 34 10"
      />
      <circle cx="14" cy="14" r="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
