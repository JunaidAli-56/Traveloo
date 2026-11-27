"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin, Search, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isoDate } from "@/lib/bookings";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [where, setWhere] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  // Dates are set after mount so server and client render the same markup.
  useEffect(() => {
    setCheckIn(isoDate(7));
    setCheckOut(isoDate(10));
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams({ q: where, in: checkIn, out: checkOut, guests: String(guests) });
    router.push(`/hotels?${q.toString()}`);
  };

  const cell = "flex flex-1 items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-sand";
  const label = "block text-[11px] font-bold uppercase tracking-wider text-ink/45";
  const input = "w-full bg-transparent text-sm font-semibold outline-none";

  return (
    <form
      onSubmit={submit}
      className={`flex flex-col gap-1 rounded-3xl bg-white p-2 shadow-2xl shadow-brand-900/15 ring-1 ring-ink/5 lg:flex-row lg:items-center ${compact ? "" : "lg:p-3"}`}
    >
      <label className={cell}>
        <MapPin className="h-5 w-5 shrink-0 text-brand-600" />
        <span className="flex-1">
          <span className={label}>Where</span>
          <input value={where} onChange={(e) => setWhere(e.target.value)} placeholder="City, hotel or country" className={input} />
        </span>
      </label>
      <span className="hidden h-10 w-px bg-ink/10 lg:block" />
      <label className={cell}>
        <CalendarDays className="h-5 w-5 shrink-0 text-brand-600" />
        <span className="flex-1">
          <span className={label}>Check in</span>
          <input type="date" value={checkIn} min={isoDate(0)} onChange={(e) => setCheckIn(e.target.value)} className={input} />
        </span>
      </label>
      <span className="hidden h-10 w-px bg-ink/10 lg:block" />
      <label className={cell}>
        <CalendarDays className="h-5 w-5 shrink-0 text-brand-600" />
        <span className="flex-1">
          <span className={label}>Check out</span>
          <input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} className={input} />
        </span>
      </label>
      <span className="hidden h-10 w-px bg-ink/10 lg:block" />
      <div className={cell}>
        <Users className="h-5 w-5 shrink-0 text-brand-600" />
        <span className="flex-1">
          <span className={label}>Guests</span>
          <span className="flex items-center gap-3">
            <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="grid h-6 w-6 place-items-center rounded-full bg-sand text-sm font-bold hover:bg-brand-100">−</button>
            <motion.span key={guests} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-4 text-center text-sm font-semibold">
              {guests}
            </motion.span>
            <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(10, g + 1))} className="grid h-6 w-6 place-items-center rounded-full bg-sand text-sm font-bold hover:bg-brand-100">+</button>
          </span>
        </span>
      </div>
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        type="submit"
        className="flex items-center justify-center gap-2 rounded-2xl bg-accent-500 px-7 py-4 font-semibold text-white shadow-lg shadow-accent-500/30 transition-colors hover:bg-accent-600"
      >
        <Search className="h-5 w-5" /> Search
      </motion.button>
    </form>
  );
}
