import Image from "next/image";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  framed?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageUrl,
}: PageHeroProps) {
  return (
    <section className="relative min-h-screen pt-20 flex items-center overflow-hidden bg-charcoal text-cream">
      <Image
        src={imageUrl}
        alt={title}
        fill
        priority
        className="object-cover object-center opacity-65 animate-hero-slow"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-charcoal/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/30"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 py-24 text-left animate-rise">
        <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold-light mb-5">
          {eyebrow}
        </p>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.03] tracking-[-0.02em] max-w-3xl text-cream">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-6 max-w-xl text-base sm:text-[17px] text-cream/85 font-normal leading-[1.65]">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
