export function Divider({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 my-6 ${
        light ? "text-gold" : "text-gold"
      }`}
      aria-hidden="true"
    >
      <span className="h-px w-20 sm:w-24 bg-current opacity-60" />
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        focusable="false"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="2" vectorEffect="non-scaling-stroke" />
        <path
          vectorEffect="non-scaling-stroke"
          d="M12 2c2 3 2 7 0 10-2-3-2-7 0-10zM12 22c-2-3-2-7 0-10 2 3 2 7 0 10zM2 12c3-2 7-2 10 0-3 2-7 2-10 0zM22 12c-3 2-7 2-10 0 3-2 7-2 10 0z"
        />
      </svg>
      <span className="h-px w-20 sm:w-24 bg-current opacity-60" />
    </div>
  );
}
