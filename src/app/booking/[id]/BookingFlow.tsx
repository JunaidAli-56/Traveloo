"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BedDouble, Building2, CalendarDays, Check, CreditCard, MapPin, ShieldCheck, Star, Users } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { addBooking, fmtDate, isoDate, nightsBetween, type Booking } from "@/lib/bookings";
import type { Hotel } from "@/lib/data";
import clsx from "clsx";

const ease = [0.22, 1, 0.36, 1] as const;
const steps = ["Your stay", "Guest details", "Payment"];

export default function BookingFlow({ hotel }: { hotel: Hotel }) {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [roomIdx, setRoomIdx] = useState(() => Math.min(+(params.get("room") ?? 0) || 0, hotel.rooms.length - 1));
  const [checkIn, setCheckIn] = useState(params.get("in") ?? "");
  const [checkOut, setCheckOut] = useState(params.get("out") ?? "");
  const [guests, setGuests] = useState(+(params.get("guests") ?? 2) || 2);
  const [form, setForm] = useState({ name: "", email: "", phone: "", requests: "" });
  const [pay, setPay] = useState<"property" | "now">("property");
  const [touched, setTouched] = useState(false);
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!checkIn) setCheckIn(isoDate(7));
    if (!checkOut) setCheckOut(isoDate(10));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const room = hotel.rooms[roomIdx];
  const nights = nightsBetween(checkIn, checkOut);
  const subtotal = room.price * nights;
  const taxes = Math.round(subtotal * 0.12);
  const discount = pay === "now" ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + taxes - discount;

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const stepValid = [nights > 0 && guests <= room.guests, form.name.trim().length > 1 && emailOk, true][step];

  const go = (d: number) => {
    if (d > 0 && !stepValid) {
      setTouched(true);
      return;
    }
    setTouched(false);
    setDir(d);
    setStep((s) => s + d);
  };

  const confirm = () => {
    setSubmitting(true);
    setTimeout(() => {
      const booking: Booking = {
        id: "TRV-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
        hotelId: hotel.id,
        hotelName: hotel.name,
        city: `${hotel.city}, ${hotel.country}`,
        image: hotel.images[0],
        room: room.name,
        checkIn,
        checkOut,
        guests,
        nights,
        total,
        guestName: form.name.trim(),
        email: form.email.trim(),
        createdAt: new Date().toISOString(),
      };
      addBooking(booking);
      setConfirmed(booking);
      setSubmitting(false);
    }, 1200);
  };

  if (confirmed) return <Confirmation booking={confirmed} />;

  return (
    <div className="container-x pb-10 pt-32">
      <Link href={`/hotels/${hotel.id}`} className="group inline-flex items-center gap-2 text-sm font-medium text-ink/60 hover:text-ink">
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to {hotel.name}
      </Link>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Complete your booking</h1>

      {/* Stepper */}
      <div className="mt-10 flex items-center gap-2 sm:gap-4">
        {steps.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-3">
              <motion.span
                animate={{ backgroundColor: i <= step ? "#047857" : "#ffffff", color: i <= step ? "#ffffff" : "#0b1f1a" }}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ring-1 ring-ink/10"
              >
                {i < step ? <Check className="h-5 w-5" /> : i + 1}
              </motion.span>
              <span className={clsx("hidden text-sm font-semibold sm:block", i <= step ? "text-ink" : "text-ink/40")}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
                <motion.div className="h-full bg-brand-600" animate={{ width: i < step ? "100%" : "0%" }} transition={{ duration: 0.6, ease }} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="relative overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-ink/5 sm:p-10">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: dir * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -50 }}
              transition={{ duration: 0.45, ease }}
            >
              {step === 0 && (
                <div className="space-y-6">
                  <h2 className="font-display text-2xl font-semibold">Your stay</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label>
                      <span className="mb-1.5 block text-sm font-medium">Check in</span>
                      <input type="date" className="field" value={checkIn} min={isoDate(0)} onChange={(e) => setCheckIn(e.target.value)} />
                    </label>
                    <label>
                      <span className="mb-1.5 block text-sm font-medium">Check out</span>
                      <input type="date" className="field" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">Guests</span>
                    <select className="field" value={guests} onChange={(e) => setGuests(+e.target.value)}>
                      {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                      ))}
                    </select>
                  </label>
                  <div>
                    <span className="mb-1.5 block text-sm font-medium">Room</span>
                    <div className="space-y-3">
                      {hotel.rooms.map((r, i) => (
                        <button
                          key={r.name}
                          onClick={() => setRoomIdx(i)}
                          className={clsx(
                            "flex w-full items-center gap-4 rounded-2xl p-3 text-left ring-1 transition",
                            i === roomIdx ? "bg-brand-50 ring-2 ring-brand-600" : "ring-ink/10 hover:ring-brand-400"
                          )}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={r.image} alt="" className="h-16 w-20 rounded-xl object-cover" />
                          <span className="flex-1">
                            <span className="block font-semibold">{r.name}</span>
                            <span className="text-xs text-ink/55">{r.beds} · up to {r.guests} guests</span>
                          </span>
                          <span className="font-bold text-brand-800">${r.price}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  {touched && !stepValid && (
                    <p className="text-sm text-accent-600">
                      {nights <= 0 ? "Check-out must be after check-in." : `${room.name} fits up to ${room.guests} guests.`}
                    </p>
                  )}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5">
                  <h2 className="font-display text-2xl font-semibold">Guest details</h2>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">Full name *</span>
                    <input className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="As shown on your ID" />
                    {touched && form.name.trim().length < 2 && <span className="mt-1 block text-xs text-accent-600">Please enter your name.</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">Email *</span>
                    <input type="email" className="field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Your confirmation goes here" />
                    {touched && !emailOk && <span className="mt-1 block text-xs text-accent-600">Please enter a valid email.</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">Phone (optional)</span>
                    <input type="tel" className="field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium">Special requests</span>
                    <textarea rows={3} className="field resize-none" value={form.requests} onChange={(e) => setForm({ ...form, requests: e.target.value })} placeholder="Late arrival, high floor, anniversary…" />
                  </label>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <h2 className="font-display text-2xl font-semibold">How would you like to pay?</h2>
                  {([
                    { id: "property", icon: Building2, title: "Pay at the property", text: "Nothing to pay today. Free cancellation until 24h before check-in." },
                    { id: "now", icon: CreditCard, title: "Pay now and save 5%", text: "Lock in your best price today with a 5% discount on the room rate." },
                  ] as const).map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setPay(o.id)}
                      className={clsx("flex w-full gap-4 rounded-2xl p-5 text-left ring-1 transition", pay === o.id ? "bg-brand-50 ring-2 ring-brand-600" : "ring-ink/10 hover:ring-brand-400")}
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-brand-700 ring-1 ring-ink/5">
                        <o.icon className="h-6 w-6" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-semibold">{o.title}</span>
                        <span className="text-sm text-ink/60">{o.text}</span>
                      </span>
                      <span className={clsx("mt-1 grid h-5 w-5 place-items-center rounded-full ring-2", pay === o.id ? "bg-brand-600 ring-brand-600" : "ring-ink/20")}>
                        {pay === o.id && <span className="h-2 w-2 rounded-full bg-white" />}
                      </span>
                    </button>
                  ))}
                  <p className="flex items-center gap-2 rounded-2xl bg-sand p-4 text-sm text-ink/65">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" />
                    This is a demo — no real payment is taken and your booking is saved only in this browser.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between border-t border-ink/10 pt-6">
            {step > 0 ? (
              <button onClick={() => go(-1)} className="btn-ghost"><ArrowLeft className="h-4 w-4" /> Back</button>
            ) : (
              <span />
            )}
            {step < steps.length - 1 ? (
              <button onClick={() => go(1)} className="btn-primary">Continue <ArrowRight className="h-4 w-4" /></button>
            ) : (
              <motion.button whileTap={{ scale: 0.97 }} onClick={confirm} disabled={submitting} className="btn-accent min-w-44">
                {submitting ? (
                  <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }} className="h-5 w-5 rounded-full border-2 border-white/40 border-t-white" />
                ) : (
                  <>Confirm booking · ${total.toLocaleString()}</>
                )}
              </motion.button>
            )}
          </div>
        </div>

        {/* Summary */}
        <aside>
          <div className="sticky top-28 overflow-hidden rounded-3xl bg-white ring-1 ring-ink/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hotel.images[0]} alt="" className="h-44 w-full object-cover" />
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold">{hotel.name}</h3>
              <p className="mt-1 flex items-center gap-1 text-sm text-ink/55"><MapPin className="h-3.5 w-3.5" /> {hotel.city}, {hotel.country}</p>
              <p className="mt-1 flex items-center gap-1 text-sm"><Star className="h-3.5 w-3.5 fill-accent-400 text-accent-400" /> {hotel.rating} · {hotel.reviews.toLocaleString()} reviews</p>

              <div className="mt-5 space-y-3 border-t border-ink/10 pt-5 text-sm">
                <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-600" /> {checkIn && fmtDate(checkIn)} → {checkOut && fmtDate(checkOut)}</p>
                <p className="flex items-center gap-2"><BedDouble className="h-4 w-4 text-brand-600" /> {room.name}</p>
                <p className="flex items-center gap-2"><Users className="h-4 w-4 text-brand-600" /> {guests} {guests === 1 ? "guest" : "guests"}</p>
              </div>

              <div className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-sm">
                <p className="flex justify-between text-ink/65"><span>${room.price} × {nights} nights</span><span>${subtotal.toLocaleString()}</span></p>
                <p className="flex justify-between text-ink/65"><span>Taxes & fees</span><span>${taxes.toLocaleString()}</span></p>
                <AnimatePresence>
                  {discount > 0 && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex justify-between text-brand-700">
                      <span>Pay-now discount</span><span>−${discount.toLocaleString()}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
                <p className="flex justify-between border-t border-ink/10 pt-3 text-lg font-bold">
                  <span>Total</span>
                  <motion.span key={total} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>${total.toLocaleString()}</motion.span>
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Confirmation({ booking }: { booking: Booking }) {
  const dots = Array.from({ length: 24 });
  return (
    <div className="container-x flex min-h-[80vh] items-center justify-center pb-10 pt-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="relative w-full max-w-xl overflow-hidden rounded-[40px] bg-white p-8 text-center shadow-2xl shadow-brand-900/10 ring-1 ring-ink/5 sm:p-12"
      >
        {/* burst */}
        <div className="pointer-events-none absolute left-1/2 top-24">
          {dots.map((_, i) => {
            const angle = (i / dots.length) * Math.PI * 2;
            const dist = 90 + (i % 3) * 40;
            return (
              <motion.span
                key={i}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, opacity: 0, scale: 0.4 }}
                transition={{ duration: 1.2, delay: 0.35, ease: "easeOut" }}
                className={clsx("absolute h-2.5 w-2.5 rounded-full", i % 2 ? "bg-accent-400" : "bg-brand-500")}
              />
            );
          })}
        </div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.2 }}
          className="relative mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-600 text-white shadow-xl shadow-brand-600/40"
        >
          <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.5 }} />
          </svg>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}>
          <h1 className="mt-8 font-display text-4xl font-semibold">You&apos;re going to {booking.city.split(",")[0]}!</h1>
          <p className="mt-3 text-ink/60">
            Booking <b className="text-ink">{booking.id}</b> is confirmed. We&apos;ve saved it to your trips.
          </p>

          <div className="mt-8 space-y-3 rounded-3xl bg-sand p-6 text-left text-sm">
            <p className="flex justify-between"><span className="text-ink/55">Hotel</span><b>{booking.hotelName}</b></p>
            <p className="flex justify-between"><span className="text-ink/55">Room</span><b>{booking.room}</b></p>
            <p className="flex justify-between"><span className="text-ink/55">Dates</span><b>{fmtDate(booking.checkIn)} → {fmtDate(booking.checkOut)}</b></p>
            <p className="flex justify-between"><span className="text-ink/55">Guests</span><b>{booking.guests}</b></p>
            <p className="flex justify-between border-t border-ink/10 pt-3 text-base"><span>Total</span><b className="text-brand-800">${booking.total.toLocaleString()}</b></p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/bookings" className="btn-primary">View my trips</Link>
            <Link href="/hotels" className="btn-ghost">Keep exploring</Link>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
