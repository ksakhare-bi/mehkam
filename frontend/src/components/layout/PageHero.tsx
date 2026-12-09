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
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-charcoal text-cream section-jaali">
      <Image
        src={imageUrl}
        alt={title}
        fill
        priority
        className="object-cover object-center opacity-50 animate-hero-slow"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-royal/45 to-charcoal/85"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center animate-rise">
        <p className="eyebrow-light">{eyebrow}</p>
        <h1 className="mt-4 font-display heading-h1 text-cream">{title}</h1>
        {subtitle ? (
          <p className="mt-5 max-w-[60ch] mx-auto text-base text-ivory/90 leading-relaxed">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
