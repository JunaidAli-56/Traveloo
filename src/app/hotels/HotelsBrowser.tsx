"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, RotateCcw, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import HotelCard from "@/components/HotelCard";
import { SplitText } from "@/components/Reveal";
import { allAmenities, hotels, hotelTypes } from "@/lib/data";
import clsx from "clsx";

const ease = [0.22, 1, 0.36, 1] as const;
const MAX_PRICE = 500;
const sorts = [
  { id: "recommended", label: "Recommended" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
] as const;

export default function HotelsBrowser() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [minStars, setMinStars] = useState(0);
  const [types, setTypes] = useState<string[]>([]);
  const [amenities, setAmenities] = useState<string[]>([]);
  const [sort, setSort] = useState<(typeof sorts)[number]["id"]>("recommended");
  const [showFilters, setShowFilters] = useState(false);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const reset = () => {
    setQuery("");
    setMaxPrice(MAX_PRICE);
    setMinStars(0);
    setTypes([]);
    setAmenities([]);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = hotels.filter(
      (h) =>
        (!q || `${h.name} ${h.city} ${h.country}`.toLowerCase().includes(q)) &&
        h.price <= maxPrice &&
        h.stars >= minStars &&
        (!types.length || types.includes(h.type)) &&
        amenities.every((a) => h.amenities.includes(a))
    );
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [query, maxPrice, minStars, types, amenities, sort]);

  const activeCount = types.length + amenities.length + (minStars ? 1 : 0) + (maxPrice < MAX_PRICE ? 1 : 0);

  const filters = (
    <div className="space-y-8">
      <div>
        <h4 className="mb-3 text-sm font-semibold">Max price per night</h4>
        <input
          type="range"
          min={100}
          max={MAX_PRICE}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)}
          className="w-full accent-brand-700"
        />
        <div className="mt-1 flex justify-between text-xs text-ink/50">
          <span>$100</span>
          <motion.span key={maxPrice} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="font-bold text-brand-700">
            ${maxPrice}
            {maxPrice === MAX_PRICE && "+"}
          </motion.span>
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold">Star rating</h4>
        <div className="flex gap-2">
          {[0, 4, 5].map((s) => (
            <button
              key={s}
              onClick={() => setMinStars(s)}
              className={clsx(
                "flex flex-1 items-center justify-center gap-1 rounded-xl border py-2 text-sm font-medium transition",
                minStars === s ? "border-brand-700 bg-brand-700 text-white" : "border-ink/10 bg-white hover:border-brand-400"
              )}
            >
              {s === 0 ? "Any" : <>{s}<Star className="h-3.5 w-3.5 fill-current" />{s < 5 && "+"}</>}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold">Property type</h4>
        <div className="grid grid-cols-2 gap-2">
          {hotelTypes.map((t) => (
            <button
              key={t}
              onClick={() => toggle(types, setTypes, t)}
              className={clsx(
                "rounded-xl border py-2 text-sm font-medium transition",
                types.includes(t) ? "border-brand-700 bg-brand-50 text-brand-800" : "border-ink/10 bg-white hover:border-brand-400"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold">Amenities</h4>
        <div className="space-y-1">
          {allAmenities.map((a) => {
            const on = amenities.includes(a);
            return (
              <button key={a} onClick={() => toggle(amenities, setAmenities, a)} className="flex w-full items-center gap-3 rounded-lg px-1 py-1.5 text-left text-sm hover:bg-white">
                <span className={clsx("grid h-5 w-5 place-items-center rounded-md border transition", on ? "border-brand-700 bg-brand-700 text-white" : "border-ink/20 bg-white")}>
                  <AnimatePresence>
                    {on && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Check className="h-3.5 w-3.5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                {a}
              </button>
            );
          })}
        </div>
      </div>

      {activeCount > 0 && (
        <button onClick={reset} className="flex items-center gap-2 text-sm font-semibold text-accent-500">
          <RotateCcw className="h-4 w-4" /> Reset filters
        </button>
      )}
    </div>
  );

  return (
    <div className="pb-10 pt-32">
      <div className="container-x">
        <p className="eyebrow">Find your stay</p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          <SplitText text="Hotels & resorts" />
        </h1>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <label className="flex flex-1 items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-ink/5 focus-within:ring-2 focus-within:ring-brand-500">
            <Search className="h-5 w-5 text-ink/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by hotel, city or country"
              className="flex-1 bg-transparent outline-none"
            />
            {query && (
              <button aria-label="Clear search" onClick={() => setQuery("")}>
                <X className="h-4 w-4 text-ink/40" />
              </button>
            )}
          </label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="rounded-2xl bg-white px-5 py-4 text-sm font-medium shadow-sm outline-none ring-1 ring-ink/5"
          >
            {sorts.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
          <button onClick={() => setShowFilters(true)} className="flex items-center justify-center gap-2 rounded-2xl bg-ink px-5 py-4 text-sm font-semibold text-white lg:hidden">
            <SlidersHorizontal className="h-4 w-4" /> Filters {activeCount > 0 && `(${activeCount})`}
          </button>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-3xl bg-sand">{filters}</div>
          </aside>

          <div>
            <p className="mb-5 text-sm text-ink/55">
              <motion.span key={results.length} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-bold text-ink">
                {results.length}
              </motion.span>{" "}
              {results.length === 1 ? "stay" : "stays"} found
            </p>

            <motion.div layout className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {results.map((h, i) => (
                  <motion.div
                    key={h.id}
                    layout
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
                    transition={{ duration: 0.6, delay: Math.min(i, 6) * 0.06, ease }}
                  >
                    <HotelCard hotel={h} priority={i < 3} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>
              {results.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-3xl bg-white p-12 text-center ring-1 ring-ink/5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/monkey.png" alt="" className="mx-auto h-28" />
                  <h3 className="mt-4 font-display text-2xl font-semibold">No stays match those filters</h3>
                  <p className="mt-2 text-ink/55">Try widening your price range or removing a few amenities.</p>
                  <button onClick={reset} className="btn-primary mt-6">Reset filters</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* mobile filter drawer */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              data-lenis-prevent
              className="fixed inset-x-0 bottom-0 z-[61] max-h-[85vh] overflow-y-auto rounded-t-3xl bg-sand p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-2xl font-semibold">Filters</h3>
                <button aria-label="Close filters" onClick={() => setShowFilters(false)} className="grid h-10 w-10 place-items-center rounded-full bg-white">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filters}
              <button onClick={() => setShowFilters(false)} className="btn-primary mt-8 w-full">
                Show {results.length} stays
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
