import Image from "next/image";
import { PageBottomSmoke } from "./PageBottomSmoke";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  mobileImageUrl?: string;
  framed?: boolean;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  imageUrl,
  mobileImageUrl,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[100svh] pt-20 md:pt-24 flex flex-col justify-end overflow-hidden bg-charcoal text-cream">
      {mobileImageUrl ? (
        <>
          <Image
            src={mobileImageUrl}
            alt={title}
            fill
            priority
            quality={90}
            className="object-cover object-center opacity-100 md:hidden"
            sizes="100vw"
          />
          <Image
            src={imageUrl}
            alt={title}
            fill
            priority
            quality={90}
            className="hidden md:block object-cover object-center opacity-100 md:animate-hero-slow"
            sizes="100vw"
          />
        </>
      ) : (
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority
          quality={90}
          className="object-cover object-center opacity-100 md:animate-hero-slow"
          sizes="(max-width: 768px) 200vw, 100vw"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25"
        aria-hidden="true"
      />
      <PageBottomSmoke />
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 pt-24 sm:pt-28 md:pt-36 pb-24 sm:pb-28 md:pb-32 text-left animate-rise">
        <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold-light mb-5">
          {eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06] tracking-[-0.02em] max-w-4xl text-cream">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-6 max-w-xl text-base sm:text-[17px] text-cream/85 font-light leading-[1.65]">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
