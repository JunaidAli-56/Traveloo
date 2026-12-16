"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BedDouble, CalendarDays, Luggage, MapPin, Trash2, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Photo from "@/components/Photo";
import { SplitText } from "@/components/Reveal";
import { cancelBooking, fmtDate, useBookings } from "@/lib/bookings";

const ease = [0.22, 1, 0.36, 1] as const;

export default function BookingsPage() {
  const bookings = useBookings();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  return (
    <div className="container-x min-h-[70vh] pb-10 pt-32">
      <p className="eyebrow">Your journeys</p>
      <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
        <SplitText text="My trips" />
      </h1>

      <div className="mt-10 space-y-5">
        <AnimatePresence mode="popLayout">
          {bookings.map((b, i) => (
            <motion.article
              key={b.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -80, transition: { duration: 0.35 } }}
              transition={{ duration: 0.6, delay: i * 0.06, ease }}
              className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5 md:flex-row"
            >
              <Photo src={b.image} alt="" sizes="(min-width: 768px) 256px, 100vw" className="relative h-48 w-full md:h-auto md:w-64" />
              <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-accent-500">{b.id}</p>
                  <Link href={`/hotels/${b.hotelId}`} className="mt-1 block font-display text-2xl font-semibold hover:text-brand-700">
                    {b.hotelName}
                  </Link>
                  <div className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-ink/60 sm:grid-cols-2">
                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {b.city}</span>
                    <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> {fmtDate(b.checkIn)} → {fmtDate(b.checkOut)}</span>
                    <span className="flex items-center gap-2"><BedDouble className="h-4 w-4" /> {b.room}</span>
                    <span className="flex items-center gap-2"><Users className="h-4 w-4" /> {b.guests} guests · {b.nights} nights</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 sm:flex-col sm:items-end">
                  <p className="text-2xl font-bold text-brand-800">${b.total.toLocaleString()}</p>
                  {confirmId === b.id ? (
                    <span className="flex gap-2">
                      <button onClick={() => setConfirmId(null)} className="rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-ink/15">Keep</button>
                      <button onClick={() => cancelBooking(b.id)} className="rounded-full bg-accent-500 px-3 py-1.5 text-sm font-semibold text-white">Cancel trip</button>
                    </span>
                  ) : (
                    <button onClick={() => setConfirmId(b.id)} className="flex items-center gap-1.5 text-sm font-medium text-ink/50 hover:text-accent-600">
                      <Trash2 className="h-4 w-4" /> Cancel
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {bookings.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[40px] bg-white px-6 py-20 text-center ring-1 ring-ink/5"
          >
            <motion.span
              animate={{ y: [0, -10, 0], rotate: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-brand-50 text-brand-700"
            >
              <Luggage className="h-10 w-10" />
            </motion.span>
            <h2 className="mt-6 font-display text-3xl font-semibold">No trips yet</h2>
            <p className="mx-auto mt-2 max-w-sm text-ink/55">When you book a stay it&apos;ll show up here. Where to first?</p>
            <Link href="/hotels" className="btn-accent mt-8">Find a stay</Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
