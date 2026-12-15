"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CardSmokeOverlay } from "@/components/public/CardSmokeOverlay";
import type { FragranceItem } from "@/lib/content-service";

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
                <Image
                  src={fam.imageUrl}
                  alt={`${fam.name} fragrance family`}
                  fill
                  className={
                    isHome
                      ? "object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      : "object-cover"
                  }
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${
                    isHome ? "from-charcoal/60" : "from-black/55"
                  } via-transparent to-transparent`}
                  aria-hidden="true"
                />
                <CardSmokeOverlay />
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
            ? "group flex flex-col shrink-0 snap-start w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-6rem)/5)] bg-ivory/40 border border-royal/15 hover:border-gold/80 transition-all duration-500"
            : "flex flex-col shrink-0 snap-start w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-6rem)/5)] bg-cream border border-royal/15";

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
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/95 text-royal border border-gold/60 shadow-sm hover:bg-royal hover:text-cream transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-cream/95 disabled:hover:text-royal"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            disabled={!canScrollRight}
            onClick={() => scrollByDirection("right")}
            aria-label="Scroll fragrances right"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/95 text-royal border border-gold/60 shadow-sm hover:bg-royal hover:text-cream transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-cream/95 disabled:hover:text-royal"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
