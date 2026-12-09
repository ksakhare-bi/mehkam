"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Play, X } from "lucide-react";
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
      {/* Category Filters */}
      <div>
        <div
          role="tablist"
          aria-label="Filter gallery by event category"
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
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
                className={`min-h-[44px] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] border rounded-[2px] transition-all duration-300 ${
                  active
                    ? "bg-gold text-charcoal border-gold"
                    : "bg-transparent text-royal border-gold/50 hover:border-gold hover:bg-ivory/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry Image Grid */}
        {filteredImages.length === 0 ? (
          <div className="text-center py-16 border border-gold/30 bg-ivory/40">
            <p className="font-display text-2xl text-royal">
              No photographs in this category yet.
            </p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((item, idx) => {
              const aspectClass =
                idx % 3 === 0
                  ? "aspect-[4/5]"
                  : idx % 3 === 1
                  ? "aspect-square"
                  : "aspect-[4/3]";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="break-inside-avoid w-full text-left jharokha-card overflow-hidden group block"
                >
                  <div
                    className={`relative w-full ${aspectClass} bg-ivory overflow-hidden`}
                  >
                    <Image
                      src={item.mediaUrl}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gold-text font-medium">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-royal">
                      {item.title}
                    </h3>
                    {item.caption ? (
                      <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                        {item.caption}
                      </p>
                    ) : null}
                    {item.location ? (
                      <p className="mt-2.5 flex items-center gap-1 text-xs text-royal/80">
                        <MapPin className="h-3.5 w-3.5 text-gold-text" />
                        <span>{item.location}</span>
                      </p>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Video Gallery Section */}
      <div className="border-t border-gold/30 pt-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">Motion &amp; Atmosphere</p>
          <h2 className="mt-3 font-display heading-h2 text-royal">
            Video Gallery
          </h2>
          <p className="mt-3 text-base text-charcoal/85">
            Experience the ambiance of our fragrance installations and
            celebrations in motion.
          </p>
        </div>

        {videoItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videoItems.map((vid) => (
              <div key={vid.id} className="jharokha-card overflow-hidden p-4">
                <div className="relative aspect-video bg-charcoal overflow-hidden">
                  <video
                    src={vid.mediaUrl}
                    poster={vid.thumbnailUrl || undefined}
                    controls
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="pt-4 px-2">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-text font-medium">
                    {vid.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl text-royal">
                    {vid.title}
                  </h3>
                  {vid.caption ? (
                    <p className="mt-1.5 text-sm text-charcoal/80">
                      {vid.caption}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-gold/40 bg-ivory/45 p-10 text-center max-w-2xl mx-auto rounded-[2px]">
            <Play className="h-8 w-8 text-gold-text mx-auto" strokeWidth={1.4} />
            <h3 className="mt-4 font-display text-2xl text-royal">
              Event Reels &amp; Installation Films
            </h3>
            <p className="mt-2 text-sm text-charcoal/80">
              New celebration films uploaded via the MEHKAM LUXE Admin Panel will
              appear here automatically.
            </p>
          </div>
        )}
      </div>

      {/* Instagram Feed Integration */}
      <div className="border-t border-gold/30 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow">Social Journal</p>
            <h2 className="mt-2 font-display heading-h2 text-royal">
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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramItems.map((post) => (
            <a
              key={`ig-${post.id}`}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden border border-gold/35 bg-charcoal rounded-[2px]"
            >
              <Image
                src={post.mediaUrl}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-charcoal/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                <span className="text-xs uppercase tracking-[0.18em] text-cream border border-gold px-3 py-1.5">
                  View on Instagram
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog (Keyboard + Touch Swipe) */}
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
