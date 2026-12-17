"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Play, X } from "lucide-react";

export interface GalleryCardItem {
  id: string;
  title: string;
  type: "image" | "video";
  url: string;
}

const TABS = [
  { id: "all", label: "All" },
  { id: "image", label: "Photos" },
  { id: "video", label: "Videos" },
] as const;

export function GallerySection({
  items,
  showFilters = true,
  eyebrow,
  heading,
  pageSize = 9,
}: {
  items: GalleryCardItem[];
  showFilters?: boolean;
  eyebrow?: string;
  heading?: string;
  pageSize?: number;
}) {
  const [activeType, setActiveType] = useState<"all" | "image" | "video">("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered =
    activeType === "all"
      ? items
      : items.filter((item) => item.type === activeType);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const activeItem = activeIndex !== null ? filtered[activeIndex] : undefined;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight" && filtered.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft" && filtered.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered.length]);

  return (
    <section className="bg-cream py-16 md:py-20 px-6 border-t border-royal/15">
      <div className="max-w-7xl mx-auto">
        {(eyebrow || heading) && (
          <div className="mb-10 text-center max-w-2xl mx-auto">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            {heading ? (
              <h2 className="mt-3 font-display text-4xl md:text-5xl text-royal leading-[1.08] tracking-[-0.015em]">
                {heading}
              </h2>
            ) : null}
          </div>
        )}

        {showFilters ? (
          <div
            className="mb-10 flex flex-wrap items-center justify-center gap-3"
            role="group"
            aria-label="Filter media by type"
          >
            {TABS.map((tab) => {
              const active = activeType === tab.id;
              const label =
                tab.id === "all" ? `All (${items.length})` : tab.label;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveType(tab.id);
                    setCurrentPage(1);
                    setActiveIndex(null);
                  }}
                  className={`rounded-full px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-royal text-cream shadow-[0_10px_24px_-10px_rgba(107,39,55,0.65)]"
                      : "border border-royal/20 bg-white/90 text-charcoal/75 hover:border-gold hover:bg-white hover:text-royal"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex((safePage - 1) * pageSize + idx)}
              aria-label={
                item.type === "video"
                  ? `Play ${item.title}`
                  : `View ${item.title}`
              }
              className="group w-full rounded-[1.25rem] border border-royal/20 bg-white p-2 text-left shadow-[0_12px_30px_-18px_rgba(90,30,45,0.24)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_42px_-18px_rgba(107,39,55,0.34)] cursor-pointer"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[0.85rem] border border-gold/40 bg-charcoal/10">
                {item.type === "video" ? (
                  <>
                    <video
                      src={
                        item.url.includes("#") ? item.url : `${item.url}#t=0.5`
                      }
                      poster={
                        item.url.includes("res.cloudinary.com") &&
                        item.url.includes("/video/upload/")
                          ? item.url
                              .replace(
                                "/video/upload/",
                                "/video/upload/so_0.5,f_auto,q_auto/"
                              )
                              .replace(/\.(mp4|webm|mov)(\?.*)?$/i, ".jpg")
                          : undefined
                      }
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="grid size-[4.25rem] place-items-center rounded-full border border-white/40 bg-white/35 backdrop-blur-[2px] transition-transform duration-300 group-hover:scale-110">
                        <span className="grid size-11 place-items-center rounded-full bg-white text-royal shadow-[0_4px_14px_rgba(0,0,0,0.22)]">
                          <Play className="ml-0.5 size-4 fill-royal" />
                        </span>
                      </span>
                    </span>
                  </>
                ) : (
                  <>
                    <Image
                      src={item.url}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span className="absolute right-3 bottom-3 grid size-9 translate-y-2 place-items-center rounded-full border border-white/40 bg-black/40 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Expand className="size-4" />
                    </span>
                  </>
                )}
              </div>
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <nav
            aria-label="Gallery pagination"
            className="mt-10 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              aria-label="Previous page"
              className="grid size-10 place-items-center rounded-full border border-royal/20 bg-white/90 text-royal transition-all duration-300 hover:border-gold hover:bg-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const active = page === safePage;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-label={`Page ${page}`}
                  aria-current={active ? "page" : undefined}
                  className={`grid size-10 place-items-center rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-royal text-cream shadow-[0_10px_24px_-10px_rgba(107,39,55,0.65)]"
                      : "border border-royal/20 bg-white/90 text-charcoal/75 hover:border-gold hover:bg-white hover:text-royal"
                  }`}
                >
                  {page}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              aria-label="Next page"
              className="grid size-10 place-items-center rounded-full border border-royal/20 bg-white/90 text-royal transition-all duration-300 hover:border-gold hover:bg-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </nav>
        ) : null}
      </div>

      {activeItem && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            aria-label="Close viewer"
            onClick={() => setActiveIndex(null)}
            className="absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
          >
            <X className="size-5" />
          </button>

          {filtered.length > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous media"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(
                    (activeIndex - 1 + filtered.length) % filtered.length
                  );
                }}
                className="absolute left-4 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next media"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % filtered.length);
                }}
                className="absolute right-4 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          ) : null}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
          >
            {activeItem.type === "video" ? (
              <video
                key={activeItem.url}
                src={activeItem.url}
                controls
                autoPlay
                playsInline
                className="max-h-[80vh] w-full object-contain"
              />
            ) : (
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={activeItem.url}
                  alt={activeItem.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}

