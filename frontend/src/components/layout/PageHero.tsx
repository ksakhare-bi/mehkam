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
        className="object-cover object-center opacity-55 animate-hero-slow"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/30"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 py-24 text-left animate-rise">
        <p className="text-[11px] font-normal uppercase tracking-[0.3em] text-gold-light mb-5">
          {eyebrow}
        </p>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.05] tracking-[-0.01em] max-w-3xl text-cream">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-6 max-w-xl text-base text-ivory/85 font-light leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
