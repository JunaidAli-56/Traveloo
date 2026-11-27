"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Plane, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useBookings } from "@/lib/bookings";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/hotels", label: "Hotels" },
  { href: "/#destinations", label: "Destinations" },
  { href: "/bookings", label: "My trips" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const bookings = useBookings();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 300 && !open);
  });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.startsWith("/#") && pathname.startsWith(href);

  return (
    <motion.header
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
    >
      <nav
        className={clsx(
          "container-x flex items-center justify-between rounded-2xl py-3 transition-all duration-500",
          scrolled ? "bg-white/80 shadow-lg shadow-ink/5 backdrop-blur-xl" : "bg-transparent"
        )}
      >
        <Link href="/" className="group flex items-center gap-2">
          <motion.span
            whileHover={{ rotate: -20, scale: 1.1 }}
            className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 text-white"
          >
            <Plane className="h-5 w-5" />
          </motion.span>
          <span className="font-display text-2xl font-semibold tracking-tight">
            Travel<span className="text-accent-500">oo</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href} className="relative">
              <Link
                href={l.href}
                className={clsx(
                  "relative z-10 block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive(l.href) ? "text-white" : "text-ink/70 hover:text-ink"
                )}
              >
                {l.label}
                {l.href === "/bookings" && bookings.length > 0 && (
                  <span className="ml-1.5 rounded-full bg-accent-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {bookings.length}
                  </span>
                )}
              </Link>
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-brand-700"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Link href="/hotels" className="btn-accent">
            Book now
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow md:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="container-x mt-2 rounded-2xl bg-white p-4 shadow-xl md:hidden"
          >
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-medium hover:bg-brand-50">
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <Link href="/hotels" onClick={() => setOpen(false)} className="btn-accent mt-2 w-full">
              Book now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
