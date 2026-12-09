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
  framed = false,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[46vh] md:min-h-[54vh] flex items-center justify-center overflow-hidden bg-charcoal text-cream">
      <Image
        src={imageUrl}
        alt={title}
        fill
        priority
        className="object-cover object-center opacity-55"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-royal/55 to-charcoal/85"
        aria-hidden="true"
      />
      {framed ? (
        <div
          className="pointer-events-none absolute inset-6 md:inset-10 border border-gold/40 rounded-t-[999px] md:rounded-t-[400px]"
          aria-hidden="true"
        />
      ) : null}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center animate-rise">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.06] text-cream">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-5 max-w-2xl mx-auto text-sm md:text-base text-ivory/90 font-light leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
