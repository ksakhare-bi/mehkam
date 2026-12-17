"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { LivingSmoke } from "@/components/public/LivingSmoke";
import { HoverSwapImage } from "@/components/public/HoverSwapImage";
import type { FragranceItem } from "@/lib/content-service";

const FRAGRANCE_HOVER_IMAGES: Record<string, string> = {
  rose: "https://images.unsplash.com/photo-1578439231583-9eca0a363860?auto=format&fit=crop&w=900&q=80",
  mogra: "https://images.unsplash.com/photo-1599499988871-06fe9f9509c5?auto=format&fit=crop&w=900&q=80",
  lavender: "https://images.unsplash.com/photo-1611625105602-42ee06be977e?auto=format&fit=crop&w=900&q=80",
  jasmine: "https://images.unsplash.com/photo-1623171404570-1d196759fe20?auto=format&fit=crop&w=900&q=80",
  sandalwood: "https://images.unsplash.com/photo-1615195695780-bb72bdeda718?auto=format&fit=crop&w=900&q=80",
  oscar: "https://images.unsplash.com/photo-1686043626878-9e391a70632d?auto=format&fit=crop&w=900&q=80",
  "kesar-chandan": "https://images.unsplash.com/photo-1615885108069-7d5bef9a7e22?auto=format&fit=crop&w=900&q=80",
  khas: "https://images.unsplash.com/photo-1515446134809-993c501ca304?auto=format&fit=crop&w=900&q=80",
  "white-tea-b": "https://images.unsplash.com/photo-1557182307-a2fd5bcafedd?auto=format&fit=crop&w=900&q=80",
  "m21-b": "https://images.unsplash.com/photo-1561407958-54aa9fa49a21?auto=format&fit=crop&w=900&q=80",
  brut: "https://images.unsplash.com/photo-1702001145743-094b0b7ead51?auto=format&fit=crop&w=900&q=80",
};

const FAMILY_FALLBACK_HOVER: Record<string, string> = {
  Floral: "https://images.unsplash.com/photo-1575543483595-568b7afb6b9e?auto=format&fit=crop&w=900&q=80",
  Woody: "https://images.unsplash.com/photo-1736098687867-3ec9f69aff2e?auto=format&fit=crop&w=900&q=80",
  Oriental: "https://images.unsplash.com/photo-1733660227163-01bc46e0d7d7?auto=format&fit=crop&w=900&q=80",
  Fresh: "https://images.unsplash.com/photo-1641997829221-a7d363722a1b?auto=format&fit=crop&w=900&q=80",
  Sweet: "https://images.unsplash.com/photo-1610487512810-b614ad747572?auto=format&fit=crop&w=900&q=80",
};

export function FragranceCarousel({
  fragrances,
  variant,
}: {
  fragrances: FragranceItem[];
  variant: "home" | "experiences";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const rafId = requestAnimationFrame(updateScrollState);
    el.addEventListener("scroll", updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("scroll", updateScrollState);
      ro.disconnect();
    };
  }, [fragrances, updateScrollState]);

  const scrollByDirection = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const isMobile = window.innerWidth < 640;
    const amount = isMobile
      ? el.clientWidth + 24
      : Math.max(280, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  const isHome = variant === "home";

  return (
    <div className="relative">
      {canScrollLeft ? (
        <button
          type="button"
          onClick={() => scrollByDirection("left")}
          aria-label="Scroll fragrances left"
          className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-cream/95 text-royal border border-gold/60 shadow-lg hover:bg-royal hover:text-cream transition-colors absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
        </button>
      ) : null}

      {canScrollRight ? (
        <button
          type="button"
          onClick={() => scrollByDirection("right")}
          aria-label="Scroll fragrances right"
          className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-cream/95 text-royal border border-gold/60 shadow-lg hover:bg-royal hover:text-cream transition-colors absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 z-20 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
        </button>
      ) : null}

      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-1"
      >
        {fragrances.map((fam) => {
          const notes = [fam.topNotes, fam.middleNotes, fam.baseNotes]
            .filter(Boolean)
            .join(isHome ? ", " : " · ");
          const idealFor = fam.eventApplications.join(" · ");

          const cardBody = (
            <>
              <div className="relative h-[240px] sm:h-[260px] w-full overflow-hidden bg-charcoal/10">
                <HoverSwapImage
                  src={fam.imageUrl}
                  hoverSrc={
                    FRAGRANCE_HOVER_IMAGES[fam.slug] ||
                    FAMILY_FALLBACK_HOVER[fam.family] ||
                    fam.imageUrl
                  }
                  alt={`${fam.name} fragrance family`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    isHome ? "from-charcoal/60" : "from-black/55"
                  } via-transparent to-transparent`}
                  aria-hidden="true"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/2 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <LivingSmoke className="mx-auto h-full w-[35%]" />
                </div>
                <p
                  className={`absolute bottom-3 left-3 right-3 ${
                    isHome ? "text-[10.5px]" : "text-[10px]"
                  } uppercase tracking-[0.16em] text-ivory/95 font-medium`}
                >
                  {notes}
                </p>
              </div>

              {isHome ? (
                <div className="flex flex-col flex-1 justify-between p-5">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-royal group-hover:text-gold-text transition-colors duration-300">
                      {fam.name}
                    </h3>
                    {idealFor ? (
                      <p className="mt-1 text-[10.5px] uppercase tracking-[0.14em] text-gold-text font-medium">
                        {idealFor}
                      </p>
                    ) : null}
                    <p className="mt-2 text-xs text-charcoal/75 font-normal leading-relaxed">
                      {fam.scentProfile}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-royal/10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-royal/80 group-hover:text-gold-text transition-colors">
                    <span>Explore Family</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              ) : (
                <div className="p-5 flex-1">
                  <h3 className="font-display text-2xl font-semibold text-royal">
                    {fam.name}
                  </h3>
                  <p className="mt-2 text-xs text-charcoal/80 font-normal leading-relaxed">
                    {fam.scentProfile}
                  </p>
                </div>
              )}
            </>
          );

          const cardClass = isHome
            ? "group flex flex-col shrink-0 snap-start w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-6rem)/5)] rounded-xl overflow-hidden bg-ivory/40 border border-royal/15 hover:border-gold/80 hover:-translate-y-0.5 transition-all duration-300"
            : "group flex flex-col shrink-0 snap-start w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-6rem)/5)] rounded-xl overflow-hidden bg-cream border border-royal/15 hover:border-gold/80 hover:-translate-y-0.5 transition-all duration-300";

          return isHome ? (
            <div
              key={fam.id}
              data-smoke-card
              className={cardClass}
            >
              {cardBody}
            </div>
          ) : (
            <div key={fam.id} data-smoke-card className={cardClass}>
              {cardBody}
            </div>
          );
        })}
      </div>

      {canScrollLeft || canScrollRight ? (
        <div className="mt-5 flex sm:hidden items-center justify-center gap-4">
          <button
            type="button"
            disabled={!canScrollLeft}
            onClick={() => scrollByDirection("left")}
            aria-label="Scroll fragrances left"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/95 text-royal border border-gold/60 shadow-sm hover:bg-royal hover:text-cream transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-cream/95 disabled:hover:text-royal"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            disabled={!canScrollRight}
            onClick={() => scrollByDirection("right")}
            aria-label="Scroll fragrances right"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/95 text-royal border border-gold/60 shadow-sm hover:bg-royal hover:text-cream transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-cream/95 disabled:hover:text-royal"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
