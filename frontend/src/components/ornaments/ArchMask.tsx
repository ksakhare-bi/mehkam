import type { ReactNode } from "react";

/**
 * Reusable Mughal arch mask using objectBoundingBox SVG clipPath
 * paired with a 1px antique-gold offset arch outline.
 */
export function ArchMask({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="mehkam-mughal-arch" clipPathUnits="objectBoundingBox">
            <path d="M0,1 L0,0.42 C0,0.18 0.14,0.08 0.28,0.05 C0.36,0.03 0.43,0.01 0.5,0 C0.57,0.01 0.64,0.03 0.72,0.05 C0.86,0.08 1,0.18 1,0.42 L1,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Offset 1px Gold Arch Outline */}
      <svg
        viewBox="0 0 100 125"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] text-gold opacity-80"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M1,124 L1,52 C1,22 15,10 29,6 C37,4 44,1.5 50,0.5 C56,1.5 63,4 71,6 C85,10 99,22 99,52 L99,124 Z"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div
        style={{ clipPath: "url(#mehkam-mughal-arch)" }}
        className="relative w-full h-full overflow-hidden"
      >
        {children}
      </div>
    </div>
  );
}
