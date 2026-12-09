"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { InstagramIcon } from "@/components/layout/InstagramIcon";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { GalleryItem } from "@/lib/content-service";

const CATEGORIES = [
  "All",
  "Weddings",
  "Corporate Events",
  "Festivals",
  "Private Celebrations",
  "Fragrance Installations",
] as const;

export function GalleryClient({
  items,
  instagramHandle,
  instagramUrl,
}: {
  items: GalleryItem[];
  instagramHandle: string;
  instagramUrl: string;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const imageItems = useMemo(
    () => items.filter((item) => item.mediaType === "image"),
    [items]
  );
  const videoItems = useMemo(
    () => items.filter((item) => item.mediaType === "video"),
    [items]
  );
  const instagramItems = useMemo(
    () => items.filter((item) => item.isInstagramFeatured).slice(0, 4),
    [items]
  );

  const filteredImages = useMemo(() => {
    if (activeCategory === "All") return imageItems;
    return imageItems.filter((item) => item.category === activeCategory);
  }, [imageItems, activeCategory]);

  const activeItem =
    lightboxIndex !== null ? filteredImages[lightboxIndex] || null : null;

  const goNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") setLightboxIndex(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, goNext, goPrev]);

  return (
    <div className="space-y-24">
      {/* Minimalist Underline Filter Tabs */}
      <div>
        <div
          role="tablist"
          aria-label="Filter gallery by event category"
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mb-14 border-b border-royal/15 pb-4"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] py-1 text-[11px] uppercase tracking-[0.22em] transition-colors border-b ${
                  active
                    ? "text-charcoal font-medium border-gold"
                    : "text-charcoal/65 border-transparent hover:text-charcoal"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Borderless 3-Column Editorial Photo Grid */}
        {filteredImages.length === 0 ? (
          <div className="text-center py-16 border border-royal/15 bg-ivory/40">
            <p className="font-display text-2xl text-royal">
              No photographs in this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredImages.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="w-full text-left group block"
              >
                <div className="relative aspect-[4/3] w-full bg-ivory overflow-hidden ring-1 ring-inset ring-royal/10">
                  <Image
                    src={item.mediaUrl}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <p className="mt-4 text-[10.5px] uppercase tracking-[0.22em] text-gold-text font-medium">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-2xl font-medium text-royal group-hover:text-gold-text transition-colors duration-300">
                  {item.title}
                </h3>
                {item.caption ? (
                  <p className="mt-1.5 text-xs text-charcoal/75 font-normal leading-relaxed">
                    {item.caption}
                  </p>
                ) : null}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Video Gallery Section */}
      <div className="border-t border-royal/15 pt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">Motion &amp; Atmosphere</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-medium text-royal leading-[1.06] tracking-[-0.015em]">
            Video Gallery
          </h2>
        </div>

        {videoItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videoItems.map((vid) => (
              <div key={vid.id} className="bg-cream">
                <div className="relative aspect-video bg-charcoal overflow-hidden">
                  <video
                    src={vid.mediaUrl}
                    poster={vid.thumbnailUrl || undefined}
                    controls
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-[10.5px] uppercase tracking-[0.22em] text-gold-text font-medium">
                  {vid.category}
                </p>
                <h3 className="mt-1 font-display text-2xl text-royal">
                  {vid.title}
                </h3>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-royal/15 bg-ivory/45 p-10 text-center max-w-2xl mx-auto">
            <Play className="h-7 w-7 text-gold-text mx-auto" strokeWidth={1.4} />
            <h3 className="mt-4 font-display text-2xl text-royal">
              Event Reels &amp; Installation Films
            </h3>
            <p className="mt-2 text-sm text-charcoal/75 font-normal">
              Films uploaded via the MEHKAM LUXE Admin Panel will appear here.
            </p>
          </div>
        )}
      </div>

      {/* Instagram Feed Integration */}
      <div className="border-t border-royal/15 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow">Social Journal</p>
            <h2 className="mt-2 font-display text-4xl text-royal">
              On Instagram · {instagramHandle}
            </h2>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark-outline self-start sm:self-auto"
          >
            <InstagramIcon className="h-4 w-4" />
            <span>Follow {instagramHandle}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {instagramItems.map((post) => (
            <a
              key={`ig-${post.id}`}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-charcoal"
            >
              <Image
                src={post.mediaUrl}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={Boolean(activeItem)}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
      >
        <DialogContent
          className="max-w-4xl bg-charcoal text-cream border-gold/50 p-0 overflow-hidden"
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX.current;
            if (diff > 50) goPrev();
            if (diff < -50) goNext();
            touchStartX.current = null;
          }}
        >
          <DialogTitle className="sr-only">
            {activeItem?.title || "Gallery Image"}
          </DialogTitle>
          {activeItem ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center bg-charcoal/85 text-cream border border-gold/60 hover:bg-gold hover:text-charcoal transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              {filteredImages.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center bg-charcoal/80 text-gold border border-gold/50 hover:bg-gold hover:text-charcoal transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center bg-charcoal/80 text-gold border border-gold/50 hover:bg-gold hover:text-charcoal transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              ) : null}

              <div className="relative w-full aspect-[16/10] bg-black">
                <Image
                  src={activeItem.mediaUrl}
                  alt={activeItem.title}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>

              <div className="p-6 border-t border-gold/30">
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                  {activeItem.category}
                  {activeItem.location ? ` · ${activeItem.location}` : ""}
                </p>
                <h3 className="mt-1 font-display text-2xl text-cream">
                  {activeItem.title}
                </h3>
                {activeItem.caption ? (
                  <p className="mt-2 text-sm text-ivory/85 leading-relaxed">
                    {activeItem.caption}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
