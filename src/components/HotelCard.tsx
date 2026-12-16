"use client";

import { motion } from "framer-motion";
import { Heart, MapPin, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Photo from "@/components/Photo";
import type { Hotel } from "@/lib/data";
import clsx from "clsx";

export default function HotelCard({ hotel, priority }: { hotel: Hotel; priority?: boolean }) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-brand-900/10"
    >
      <Link href={`/hotels/${hotel.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Photo
            src={hotel.images[0]}
            alt={hotel.name}
            priority={priority}
            sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
            className="absolute inset-0"
            imgClassName="ease-[var(--ease-smooth)] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
          {hotel.tag && (
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-800 backdrop-blur">
              {hotel.tag}
            </span>
          )}
          <span className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-ink/40 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-accent-400 text-accent-400" />
            {hotel.rating} <span className="font-normal text-white/70">({hotel.reviews.toLocaleString()})</span>
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-semibold leading-tight">{hotel.name}</h3>
              <p className="mt-1 flex items-center gap-1 text-sm text-ink/55">
                <MapPin className="h-3.5 w-3.5" /> {hotel.city}, {hotel.country}
              </p>
            </div>
            <span className="shrink-0 rounded-lg bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700">{hotel.type}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 3).map((a) => (
              <span key={a} className="rounded-full bg-sand px-2.5 py-1 text-xs text-ink/60">
                {a}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-end justify-between border-t border-ink/5 pt-4">
            <p>
              <span className="text-2xl font-bold text-brand-800">${hotel.price}</span>
              <span className="text-sm text-ink/50"> / night</span>
            </p>
            <span className="translate-x-2 text-sm font-semibold text-accent-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              View stay →
            </span>
          </div>
        </div>
      </Link>

      <motion.button
        aria-label={liked ? "Remove from saved" : "Save"}
        whileTap={{ scale: 0.8 }}
        onClick={() => setLiked((l) => !l)}
        className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur"
      >
        <motion.span animate={liked ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={{ duration: 0.35 }}>
          <Heart className={clsx("h-4 w-4 transition-colors", liked ? "fill-accent-500 text-accent-500" : "text-ink/60")} />
        </motion.span>
      </motion.button>
    </motion.article>
  );
}
