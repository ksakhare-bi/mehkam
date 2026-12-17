import { useId, type CSSProperties } from "react";

const WISPS = [
  {
    d: "M100 300 C 60 240, 150 200, 100 150 S 50 60, 110 0",
    w: 9,
    delay: "0s",
    dur: "7s",
  },
  {
    d: "M110 300 C 160 250, 60 210, 115 150 S 160 70, 95 0",
    w: 9,
    delay: "2.3s",
    dur: "8s",
  },
  {
    d: "M95 300 C 40 260, 130 190, 80 140 S 120 40, 70 0",
    w: 10,
    delay: "4.6s",
    dur: "9s",
  },
];

/**
 * Soft mauve/rose SVG smoke wisps rising upward and dissolving (from living.tsx).
 */
export function LivingSmoke({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `smoke-grad-${uid}`;
  const blurId = `smoke-blur-${uid}`;

  return (
    <svg
      viewBox="0 0 200 300"
      aria-hidden="true"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff8f5" stopOpacity="0" />
          <stop offset="0.3" stopColor="#fde8ef" stopOpacity="0.95" />
          <stop offset="0.7" stopColor="#f5c6d6" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff8f5" stopOpacity="0" />
        </linearGradient>
        <filter id={blurId} x="-50%" y="-20%" width="200%" height="140%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>
      <g filter={`url(#${blurId})`}>
        {WISPS.map((p, i) => (
          <path
            key={i}
            d={p.d}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={p.w}
            strokeLinecap="round"
            className="smoke-wisp"
            style={
              {
                animationDelay: p.delay,
                animationDuration: p.dur,
              } as CSSProperties
            }
          />
        ))}
      </g>
    </svg>
  );
}
