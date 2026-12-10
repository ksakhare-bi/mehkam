import Image from "next/image";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="min-h-[70vh] flex flex-col items-center justify-center bg-cream px-6 py-24"
    >
      <div className="relative flex items-center justify-center h-20 w-20">
        <span className="absolute inset-0 rounded-full border-2 border-gold/25 border-t-royal animate-spin" />
        <Image
          src="/images/main-logo.png"
          alt="MEHKAM LUXE"
          width={48}
          height={48}
          className="h-12 w-12 object-contain"
          priority
        />
      </div>
      <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.28em] text-royal/80">
        Loading...
      </p>
    </div>
  );
}
