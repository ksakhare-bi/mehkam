"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FragranceItem } from "@/lib/content-service";

const FAMILIES = [
  "All",
  "Floral",
  "Woody",
  "Oriental",
  "Fresh",
  "Sweet",
] as const;

export function FragranceCollectionClient({
  fragrances,
  initialFamily = "All",
}: {
  fragrances: FragranceItem[];
  initialFamily?: string;
}) {
  const validInitial = FAMILIES.includes(
    initialFamily as (typeof FAMILIES)[number]
  )
    ? initialFamily
    : "All";

  const [selectedFamily, setSelectedFamily] = useState<string>(validInitial);

  function handleSelectFamily(family: string) {
    setSelectedFamily(family);
    const url =
      family === "All"
        ? "/fragrance-collection"
        : `/fragrance-collection?family=${encodeURIComponent(family)}`;
    window.history.replaceState(null, "", url);
  }

  const filtered = useMemo(() => {
    if (selectedFamily === "All") return fragrances;
    return fragrances.filter((f) => f.family === selectedFamily);
  }, [fragrances, selectedFamily]);

  return (
    <div>
      {/* Minimalist Underline Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter fragrances by family"
        className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mb-14 border-b border-royal/15 pb-4"
      >
        {FAMILIES.map((family) => {
          const active = selectedFamily === family;
          return (
            <button
              key={family}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectFamily(family)}
              className={`min-h-[40px] py-1 text-[11px] uppercase tracking-[0.22em] transition-colors border-b ${
                active
                  ? "text-charcoal font-medium border-gold"
                  : "text-charcoal/65 border-transparent hover:text-charcoal"
              }`}
            >
              {family}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filtered.length} fragrance{filtered.length === 1 ? "" : "s"}
        {selectedFamily === "All" ? "" : ` in ${selectedFamily}`}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-16 border border-royal/15 bg-ivory/40">
          <p className="font-display text-2xl text-royal">
            No fragrances in this family yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map((item) => {
            const hasConfirmedNotes = Boolean(
              item.topNotes || item.middleNotes || item.baseNotes
            );
            return (
              <article
                key={item.id}
                className="flex flex-col border border-royal/15 bg-cream hover:border-gold transition-colors"
              >
                {item.imageUrl ? (
                  <div className="relative aspect-[4/3] w-full bg-ivory overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                ) : null}

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold-text font-medium">
                      {item.family}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-medium text-royal">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal/75 font-normal leading-relaxed">
                      {item.scentProfile}
                    </p>

                    {hasConfirmedNotes ? (
                      <dl className="mt-5 pt-4 border-t border-royal/15 space-y-2 text-xs">
                        {item.topNotes ? (
                          <div className="flex justify-between gap-4">
                            <dt className="uppercase tracking-[0.15em] text-gold-text text-[10.5px]">
                              Top Notes
                            </dt>
                            <dd className="text-charcoal/85 text-right font-light">
                              {item.topNotes}
                            </dd>
                          </div>
                        ) : null}
                        {item.middleNotes ? (
                          <div className="flex justify-between gap-4">
                            <dt className="uppercase tracking-[0.15em] text-gold-text text-[10.5px]">
                              Heart Notes
                            </dt>
                            <dd className="text-charcoal/85 text-right font-light">
                              {item.middleNotes}
                            </dd>
                          </div>
                        ) : null}
                        {item.baseNotes ? (
                          <div className="flex justify-between gap-4">
                            <dt className="uppercase tracking-[0.15em] text-gold-text text-[10.5px]">
                              Base Notes
                            </dt>
                            <dd className="text-charcoal/85 text-right font-light">
                              {item.baseNotes}
                            </dd>
                          </div>
                        ) : null}
                      </dl>
                    ) : null}

                    {item.eventApplications.length > 0 ? (
                      <p className="mt-4 pt-4 border-t border-royal/15 text-xs text-charcoal/75 font-light">
                        <span className="uppercase tracking-[0.16em] text-gold-text mr-2">
                          Ideal for:
                        </span>
                        {item.eventApplications.join(" · ")}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-7">
                    <Link
                      href={`/contact-us?service=${encodeURIComponent(
                        `Fragrance: ${item.name}`
                      )}`}
                      className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-royal border-b border-gold pb-1 hover:text-gold-text transition-colors"
                    >
                      <span>Enquire About This</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
