"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import type { FragranceItem } from "@/lib/content-service";

const FAMILIES = ["All", "Floral", "Woody", "Oriental", "Fresh", "Sweet"] as const;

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

  const filtered = useMemo(() => {
    if (selectedFamily === "All") return fragrances;
    return fragrances.filter((f) => f.family === selectedFamily);
  }, [fragrances, selectedFamily]);

  return (
    <div>
      {/* Family Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter fragrances by family"
        className="flex flex-wrap items-center justify-center gap-3 mb-14"
      >
        {FAMILIES.map((family) => {
          const active = selectedFamily === family;
          return (
            <button
              key={family}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedFamily(family)}
              className={`px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] border transition-all duration-300 ${
                active
                  ? "bg-royal text-cream border-royal"
                  : "bg-transparent text-royal border-gold/50 hover:border-gold hover:bg-ivory/50"
              }`}
            >
              {family}
            </button>
          );
        })}
      </div>

      {/* Fragrance Cards */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 border border-gold/30 bg-ivory/40">
          <p className="font-display text-2xl text-royal">
            No fragrances in this family yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="jharokha-card flex flex-col overflow-hidden"
            >
              {item.imageUrl ? (
                <div className="relative h-64 w-full bg-ivory overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <span className="absolute top-4 left-4 bg-charcoal/85 text-gold px-3 py-1 text-[10px] uppercase tracking-[0.22em] border border-gold/40">
                    {item.family}
                  </span>
                </div>
              ) : null}

              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  {!item.imageUrl ? (
                    <span className="eyebrow">{item.family}</span>
                  ) : null}
                  <h3 className="mt-1 font-display text-3xl text-royal">
                    {item.name}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm text-charcoal/80 leading-relaxed font-light">
                    {item.scentProfile}
                  </p>

                  {/* Olfactory Notes */}
                  {(item.topNotes || item.middleNotes || item.baseNotes) ? (
                    <dl className="mt-5 pt-4 border-t border-gold/25 space-y-2 text-xs">
                      {item.topNotes ? (
                        <div className="flex justify-between gap-4">
                          <dt className="uppercase tracking-[0.15em] text-gold text-[10px]">
                            Top Notes
                          </dt>
                          <dd className="text-charcoal/85 text-right">
                            {item.topNotes}
                          </dd>
                        </div>
                      ) : null}
                      {item.middleNotes ? (
                        <div className="flex justify-between gap-4">
                          <dt className="uppercase tracking-[0.15em] text-gold text-[10px]">
                            Heart Notes
                          </dt>
                          <dd className="text-charcoal/85 text-right">
                            {item.middleNotes}
                          </dd>
                        </div>
                      ) : null}
                      {item.baseNotes ? (
                        <div className="flex justify-between gap-4">
                          <dt className="uppercase tracking-[0.15em] text-gold text-[10px]">
                            Base Notes
                          </dt>
                          <dd className="text-charcoal/85 text-right">
                            {item.baseNotes}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  ) : null}

                  {/* Suggested Event Applications */}
                  {item.eventApplications.length > 0 ? (
                    <div className="mt-5 pt-4 border-t border-gold/25">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-gold flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3" />
                        <span>Suggested Applications</span>
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.eventApplications.map((app) => (
                          <span
                            key={app}
                            className="text-[10.5px] px-2.5 py-1 bg-ivory/70 border border-gold/30 text-royal"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="mt-7">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      `Fragrance: ${item.name}`
                    )}`}
                    className="btn-royal w-full"
                  >
                    Enquire About This Fragrance
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
