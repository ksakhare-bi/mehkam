import { useId } from "react";
import QRCode from "qrcode";

interface InstagramQrCardProps {
  url: string;
  handle?: string;
  size?: "sm" | "md";
}

/**
 * Renders a genuinely scannable, gold-bordered Instagram QR card
 * matching the MEHKAM LUXE aesthetic (rounded modules, warm gold-to-plum
 * gradient, centered Instagram emblem, and clickable link).
 */
export function InstagramQrCard({
  url,
  handle = "@mehkam.luxe",
  size = "md",
}: InstagramQrCardProps) {
  const gradId = useId();
  const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
  const count = qr.modules.size;
  const data = qr.modules.data;

  const isFinderZone = (r: number, c: number) =>
    (r < 7 && c < 7) ||
    (r < 7 && c >= count - 7) ||
    (r >= count - 7 && c < 7);

  // Clear ~21% center area for the Instagram emblem (safe with level "H" 30% ECC)
  const center = (count - 1) / 2;
  const clearHalf = count * 0.135;
  const isCenterClear = (r: number, c: number) =>
    Math.abs(r - center) < clearHalf && Math.abs(c - center) < clearHalf;

  const dots: Array<{ cx: number; cy: number }> = [];
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (isFinderZone(r, c) || isCenterClear(r, c)) continue;
      if (data[r * count + c]) {
        dots.push({ cx: c + 0.5, cy: r + 0.5 });
      }
    }
  }

  const finders = [
    { x: 0, y: 0 },
    { x: count - 7, y: 0 },
    { x: 0, y: count - 7 },
  ];

  const pad = 1.5;
  const vbSize = count + pad * 2;
  const iconBoxSize = clearHalf * 1.7;
  const iconOffset = count / 2 - iconBoxSize / 2;

  const isSmall = size === "sm";
  const displayHandle = handle.startsWith("@")
    ? handle.toUpperCase()
    : `@${handle.toUpperCase()}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Scan or click to open ${handle} on Instagram`}
      className={`group inline-flex flex-col items-center rounded-2xl border-2 border-[#c99e48] bg-white shadow-[0_10px_28px_-14px_rgba(61,15,27,0.35)] transition-transform duration-300 hover:-translate-y-0.5 ${
        isSmall ? "p-2.5 w-[136px]" : "p-3.5 w-[176px]"
      }`}
    >
      <svg
        viewBox={`${-pad} ${-pad} ${vbSize} ${vbSize}`}
        className="w-full h-auto"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d49b38" />
            <stop offset="48%" stopColor="#c94b5d" />
            <stop offset="100%" stopColor="#852b63" />
          </linearGradient>
        </defs>

        <g fill={`url(#${gradId})`}>
          {finders.map((f, i) => (
            <g key={i}>
              <rect
                x={f.x + 0.45}
                y={f.y + 0.45}
                width={6.1}
                height={6.1}
                rx={1.55}
                fill="none"
                stroke={`url(#${gradId})`}
                strokeWidth={0.9}
              />
              <rect
                x={f.x + 2}
                y={f.y + 2}
                width={3}
                height={3}
                rx={0.95}
              />
            </g>
          ))}

          {dots.map((d, idx) => (
            <circle key={idx} cx={d.cx} cy={d.cy} r={0.39} />
          ))}
        </g>

        {/* Centered Instagram Icon */}
        <g transform={`translate(${iconOffset}, ${iconOffset}) scale(${iconBoxSize / 24})`}>
          <rect
            x="2.2"
            y="2.2"
            width="19.6"
            height="19.6"
            rx="5.5"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.3"
          />
          <circle
            cx="12"
            cy="12"
            r="4.5"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="2.3"
          />
          <circle cx="17.2" cy="6.8" r="1.35" fill={`url(#${gradId})`} />
        </g>
      </svg>

      <span
        className={`mt-1.5 font-sans font-semibold tracking-[0.08em] text-[#852b63] group-hover:text-royal transition-colors ${
          isSmall ? "text-[10.5px]" : "text-[12px]"
        }`}
      >
        {displayHandle}
      </span>
    </a>
  );
}
