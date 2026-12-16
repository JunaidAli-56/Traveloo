"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, BedDouble, Check, ChevronLeft, ChevronRight, Expand, MapPin, Maximize, ShieldCheck, Star, Users, X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import HotelCard from "@/components/HotelCard";
import Photo from "@/components/Photo";
import { Reveal, SplitText } from "@/components/Reveal";
import { isoDate, nightsBetween } from "@/lib/bookings";
import { hotels, type Hotel } from "@/lib/data";
import clsx from "clsx";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HotelDetail({ hotel }: { hotel: Hotel }) {
  const router = useRouter();
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [roomIdx, setRoomIdx] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    setCheckIn(isoDate(7));
    setCheckOut(isoDate(10));
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => ((i ?? 0) + 1) % hotel.images.length);
      if (e.key === "ArrowLeft") setLightbox((i) => ((i ?? 0) - 1 + hotel.images.length) % hotel.images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, hotel.images.length]);

  const room = hotel.rooms[roomIdx];
  const nights = nightsBetween(checkIn, checkOut);
  const subtotal = room.price * nights;
  const taxes = Math.round(subtotal * 0.12);
  const tooManyGuests = guests > room.guests;

  const reserve = () => {
    const q = new URLSearchParams({ room: String(roomIdx), in: checkIn, out: checkOut, guests: String(guests) });
    router.push(`/booking/${hotel.id}?${q}`);
  };

  const similar = hotels.filter((h) => h.id !== hotel.id && (h.type === hotel.type || h.country === hotel.country)).slice(0, 3);

  return (
    <div className="pt-28">
      <div className="container-x">
        <Link href="/hotels" className="group inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> All hotels
        </Link>

        <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex">
                {Array.from({ length: hotel.stars }).map((_, i) => (
                  <motion.span key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 + i * 0.08 }}>
                    <Star className="h-4 w-4 fill-accent-400 text-accent-400" />
                  </motion.span>
                ))}
              </span>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{hotel.type}</span>
            </div>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              <SplitText text={hotel.name} />
            </h1>
            <p className="mt-3 flex items-center gap-2 text-ink/60">
              <MapPin className="h-4 w-4" /> {hotel.city}, {hotel.country}
              <span className="mx-1">·</span>
              <Star className="h-4 w-4 fill-ink text-ink" /> <b className="text-ink">{hotel.rating}</b> ({hotel.reviews.toLocaleString()} reviews)
            </p>
          </div>
          <p className="text-right">
            <span className="text-sm text-ink/50">from</span>{" "}
            <span className="font-display text-4xl font-semibold text-brand-800">${hotel.price}</span>
            <span className="text-ink/50"> / night</span>
          </p>
        </div>

        {/* Gallery */}
        <div className="mt-8 grid h-[480px] grid-cols-4 grid-rows-2 gap-3 overflow-hidden rounded-3xl">
          {hotel.images.slice(0, 4).map((src, i) => (
            <motion.button
              key={src}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: i * 0.1, ease }}
              onClick={() => setLightbox(i)}
              className={clsx(
                "group relative overflow-hidden",
                i === 0 ? "col-span-4 row-span-2 md:col-span-2" : i === 3 ? "hidden md:col-span-2 md:block" : "hidden md:block"
              )}
            >
              <Photo
                src={src}
                alt={`${hotel.name} photo ${i + 1}`}
                sizes={i === 0 || i === 3 ? "(min-width: 768px) 50vw, 100vw" : "25vw"}
                priority={i === 0}
                critical={i === 0}
                className="absolute inset-0"
                imgClassName="group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/15" />
              {i === 0 && (
                <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold backdrop-blur">
                  <Expand className="h-4 w-4" /> View {hotel.images.length} photos
                </span>
              )}
            </motion.button>
          ))}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_400px]">
          <div>
            <Reveal>
              <h2 className="font-display text-3xl font-semibold">About this stay</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/65">{hotel.description}</p>
            </Reveal>

            <Reveal className="mt-10">
              <h3 className="text-xl font-semibold">What this place offers</h3>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {hotel.amenities.map((a, i) => (
                  <motion.div
                    key={a}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 rounded-2xl bg-white p-4 text-sm font-medium ring-1 ring-ink/5"
                  >
                    <Check className="h-4 w-4 text-brand-600" /> {a}
                  </motion.div>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-xl font-semibold">Choose your room</h3>
              <div className="mt-5 space-y-4">
                {hotel.rooms.map((r, i) => {
                  const selected = i === roomIdx;
                  return (
                    <motion.button
                      key={r.name}
                      onClick={() => setRoomIdx(i)}
                      whileHover={{ scale: 1.01 }}
                      className={clsx(
                        "relative flex w-full flex-col overflow-hidden rounded-3xl bg-white text-left ring-1 transition-shadow sm:flex-row",
                        selected ? "shadow-xl shadow-brand-900/10 ring-2 ring-brand-600" : "ring-ink/5 hover:shadow-lg"
                      )}
                    >
                      <Photo src={r.image} alt={r.name} sizes="(min-width: 640px) 208px, 100vw" className="relative h-44 w-full sm:h-auto sm:w-52" />
                      <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                        <div>
                          <h4 className="font-display text-xl font-semibold">{r.name}</h4>
                          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/60">
                            <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" /> {r.beds}</span>
                            <span className="flex items-center gap-1"><Maximize className="h-4 w-4" /> {r.size} m²</span>
                            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> Up to {r.guests}</span>
                          </div>
                          <p className="mt-2 flex items-center gap-1 text-xs font-medium text-brand-700"><ShieldCheck className="h-3.5 w-3.5" /> Free cancellation</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-brand-800">${r.price}</p>
                          <p className="text-xs text-ink/50">per night</p>
                        </div>
                      </div>
                      <AnimatePresence>
                        {selected && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0 }}
                            className="absolute right-4 top-4 grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-white"
                          >
                            <Check className="h-4 w-4" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Booking widget */}
          <aside>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease }}
              className="sticky top-28 rounded-3xl bg-white p-6 shadow-2xl shadow-brand-900/10 ring-1 ring-ink/5"
            >
              <p>
                <motion.span key={room.price} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block text-3xl font-bold text-brand-800">
                  ${room.price}
                </motion.span>
                <span className="text-ink/50"> / night</span>
              </p>
              <p className="mt-1 text-sm text-ink/55">{room.name}</p>

              <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-2xl ring-1 ring-ink/10">
                <label className="border-b border-r border-ink/10 p-3">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/45">Check in</span>
                  <input type="date" value={checkIn} min={isoDate(0)} onChange={(e) => setCheckIn(e.target.value)} className="w-full text-sm font-semibold outline-none" />
                </label>
                <label className="border-b border-ink/10 p-3">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/45">Check out</span>
                  <input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} className="w-full text-sm font-semibold outline-none" />
                </label>
                <div className="col-span-2 flex items-center justify-between p-3">
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/45">Guests</span>
                    <span className="text-sm font-semibold">{guests} {guests === 1 ? "guest" : "guests"}</span>
                  </span>
                  <span className="flex gap-2">
                    <button aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-ink/15 hover:bg-sand">−</button>
                    <button aria-label="More guests" onClick={() => setGuests((g) => Math.min(8, g + 1))} className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-ink/15 hover:bg-sand">+</button>
                  </span>
                </div>
              </div>

              <AnimatePresence>
                {tooManyGuests && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-3 text-sm text-accent-600">
                    This room fits up to {room.guests} guests — pick a larger room.
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: nights && !tooManyGuests ? 1.02 : 1 }}
                whileTap={{ scale: 0.98 }}
                disabled={!nights || tooManyGuests}
                onClick={reserve}
                className="mt-5 w-full rounded-2xl bg-accent-500 py-4 font-semibold text-white shadow-lg shadow-accent-500/30 transition-colors hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {nights ? "Reserve" : "Choose your dates"}
              </motion.button>
              <p className="mt-3 text-center text-xs text-ink/50">You won&apos;t be charged yet</p>

              {nights > 0 && (
                <div className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-sm">
                  <p className="flex justify-between text-ink/65"><span>${room.price} × {nights} nights</span><span>${subtotal}</span></p>
                  <p className="flex justify-between text-ink/65"><span>Taxes & fees</span><span>${taxes}</span></p>
                  <p className="flex justify-between border-t border-ink/10 pt-3 text-base font-bold">
                    <span>Total</span>
                    <motion.span key={subtotal + taxes} initial={{ scale: 1.15, color: "#f06d08" }} animate={{ scale: 1, color: "#0b1f1a" }}>
                      ${(subtotal + taxes).toLocaleString()}
                    </motion.span>
                  </p>
                </div>
              )}
            </motion.div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="mt-24">
            <Reveal>
              <h2 className="font-display text-3xl font-semibold">You might also like</h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((h, i) => (
                <Reveal key={h.id} delay={i * 0.1}>
                  <HotelCard hotel={h} />
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/90 p-4 backdrop-blur"
            onClick={() => setLightbox(null)}
          >
            <button aria-label="Close" className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="h-6 w-6" />
            </button>
            <button
              aria-label="Previous photo"
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + hotel.images.length) % hotel.images.length); }}
              className="absolute left-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-8"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <span aria-hidden className="absolute h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-white" />
            <AnimatePresence mode="wait">
              <motion.img
                key={lightbox}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                src={hotel.images[lightbox]}
                alt=""
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[85vh] max-w-[90vw] rounded-2xl object-contain"
                transition={{ duration: 0.5, ease }}
              />
            </AnimatePresence>
            <button
              aria-label="Next photo"
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % hotel.images.length); }}
              className="absolute right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-8"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            <p className="absolute bottom-6 text-sm text-white/70">{lightbox + 1} / {hotel.images.length}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
