"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, Plane } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <footer className="relative mt-24 overflow-hidden bg-brand-950 text-white">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="container-x relative py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-800">
                <Plane className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-semibold">
                Travel<span className="text-accent-400">oo</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Hand-picked stays in the world&apos;s most beautiful places. Find it, book it, go.
            </p>
            <div className="mt-6 space-y-2 text-sm text-white/70">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-accent-400" /> 12 Harbour Street, Lisbon</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent-400" /> +351 210 000 000</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent-400" /> hello@traveloo.example</p>
            </div>
          </div>

          {[
            { title: "Explore", items: [["Hotels", "/hotels"], ["Destinations", "/#destinations"], ["My trips", "/bookings"]] },
            { title: "Company", items: [["About", "/#why"], ["Reviews", "/#reviews"], ["Careers", "/"]] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40">{col.title}</h4>
              <ul className="mt-5 space-y-3">
                {col.items.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="group inline-flex items-center gap-1 text-white/80 transition hover:text-white">
                      {label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40">Travel deals</h4>
            <p className="mt-5 text-sm text-white/60">Get secret prices and new destinations in your inbox once a month.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setDone(true);
              }}
              className="mt-4 flex overflow-hidden rounded-full bg-white/10 p-1 ring-1 ring-white/15 focus-within:ring-accent-400"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-white/40"
              />
              <motion.button whileTap={{ scale: 0.95 }} className="rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold">
                {done ? "Subscribed ✓" : "Join"}
              </motion.button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Traveloo. All rights reserved.</p>
          <p>Made with care for curious travellers.</p>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden whitespace-nowrap pb-4 font-display text-[18vw] font-semibold leading-none text-white/[0.04]">
        Traveloo
      </div>
    </footer>
  );
}
