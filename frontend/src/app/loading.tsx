import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="min-h-[75vh] flex flex-col items-center justify-center bg-cream px-6 py-24"
    >
      <div className="relative flex items-center justify-center h-28 w-28 sm:h-32 sm:w-32">
        <span className="absolute inset-0 rounded-full border-2 border-gold/25 border-t-royal animate-spin" />
        <span className="absolute inset-2 rounded-full border border-gold/30 border-b-gold animate-pulse" />
        <Image
          src="/images/main-logo.png"
          alt="MEHKAM LUXE"
          width={96}
          height={96}
          className="h-20 w-20 sm:h-24 sm:w-24 object-contain"
          priority
        />
      </div>

      <div className="mt-5 flex flex-col items-center text-center leading-none">
        <span className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.24em] uppercase text-royal">
          MEHKAM
        </span>
        <span className="mt-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.42em] uppercase text-gold-text">
          LUXE
        </span>
      </div>

      <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-royal/75">
        Preparing your experience...
      </p>
    </div>
  );
}
