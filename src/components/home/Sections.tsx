"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, BadgeDollarSign, Headphones, MapPin, Quote, ShieldCheck, Sparkles, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Counter from "@/components/Counter";
import HotelCard from "@/components/HotelCard";
import Photo from "@/components/Photo";
import { Reveal, Stagger, fadeUp } from "@/components/Reveal";
import { destinations, hotels, img, testimonials } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{title}</h2>
      </Reveal>
      {children && <Reveal delay={0.15}>{children}</Reveal>}
    </div>
  );
}

export function Marquee() {
  const words = ["Maldives", "Santorini", "Bali", "Tokyo", "Paris", "Dubai", "Vevey", "Raja Ampat", "Skadar", "Fanjingshan"];
  return (
    <div className="mt-20 overflow-hidden border-y border-ink/10 py-6">
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-3xl italic text-ink/30 sm:text-4xl">
            {w} <Sparkles className="h-5 w-5 text-accent-500" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Destinations() {
  return (
    <section id="destinations" className="container-x scroll-mt-28 py-24">
      <SectionHead eyebrow="Featured destinations" title="Places that will change how you see the world">
        <Link href="/hotels" className="btn-ghost">
          See all places <ArrowRight className="h-4 w-4" />
        </Link>
      </SectionHead>

      <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map((d, i) => (
          <motion.div key={d.name} variants={fadeUp} className={i % 2 ? "lg:mt-12" : ""}>
            <Link href={`/hotels?q=${encodeURIComponent(d.name)}`} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl">
              <Photo src={d.image} alt={d.name} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="absolute inset-0" imgClassName="ease-[var(--ease-smooth)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="flex items-center gap-1 text-sm text-white/75"><MapPin className="h-3.5 w-3.5" /> {d.country}</p>
                <h3 className="mt-1 font-display text-3xl font-semibold">{d.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-white/80">{d.hotels} stays</span>
                  <span className="grid h-10 w-10 -rotate-45 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-0">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </Stagger>
    </section>
  );
}

export function PopularHotels() {
  const filters = ["All", "Resort", "Boutique", "Villa", "Hotel"] as const;
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = hotels.filter((h) => active === "All" || h.type === active).slice(0, 6);

  return (
    <section id="popular" className="scroll-mt-28 bg-white py-24">
      <div className="container-x">
        <SectionHead eyebrow="Popular stays" title="Our travellers' favourite hotels this season">
          <div className="flex flex-wrap gap-2 rounded-full bg-sand p-1.5">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === f ? "text-white" : "text-ink/60 hover:text-ink"}`}
              >
                {active === f && (
                  <motion.span layoutId="home-filter" className="absolute inset-0 rounded-full bg-brand-700" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                )}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </SectionHead>

        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((h, i) => (
              <motion.div
                key={h.id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.6, delay: i * 0.05, ease }}
              >
                <HotelCard hotel={h} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-12 text-center">
          <Link href="/hotels" className="btn-primary px-8 py-4">
            View all {hotels.length} hotels <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const features = [
    { icon: BadgeDollarSign, title: "Best price promise", text: "Find it cheaper elsewhere and we'll refund the difference." },
    { icon: ShieldCheck, title: "Secure, flexible booking", text: "Free cancellation on most rooms, up to 24 hours before." },
    { icon: Headphones, title: "24/7 travel support", text: "Real people, ready to help in 30 languages, day or night." },
  ];

  return (
    <section id="why" ref={ref} className="container-x scroll-mt-28 py-28">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <motion.div style={{ rotate }} className="absolute inset-8 rounded-[40%] bg-gradient-to-br from-brand-200 to-brand-50 blur-2xl" />
          <motion.div style={{ y }} className="relative mx-auto w-full max-w-lg">
            <Image src="/images/hero.png" alt="Traveller with a backpack exploring new worlds" width={687} height={654} sizes="(min-width: 640px) 512px, 100vw" className="h-auto w-full" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-2 top-10 rounded-2xl bg-white p-4 shadow-xl sm:left-4"
          >
            <p className="text-3xl font-bold text-brand-700"><Counter to={98} suffix="%" /></p>
            <p className="text-xs text-ink/55">Happy travellers</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 right-0 rounded-2xl bg-ink p-4 text-white shadow-xl sm:right-6"
          >
            <p className="flex items-center gap-1 text-3xl font-bold"><Counter to={4.9} decimals={1} /> <Star className="h-5 w-5 fill-accent-400 text-accent-400" /></p>
            <p className="text-xs text-white/60">Average rating</p>
          </motion.div>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow">Why Traveloo</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              A new way to explore <span className="italic text-brand-700">the world</span>
            </h2>
            <p className="mt-5 text-lg text-ink/60">
              We visit, test and hand-pick every stay so you don&apos;t have to scroll through thousands of listings. Just great places,
              honest prices and a booking flow that takes minutes.
            </p>
          </Reveal>

          <Stagger className="mt-10 space-y-4">
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                whileHover={{ x: 8 }}
                className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <f.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{f.text}</p>
                </div>
              </motion.div>
            ))}
          </Stagger>

          <Stagger className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/10 pt-8">
            {[
              { n: 12000, s: "+", l: "Stays" },
              { n: 140, s: "", l: "Countries" },
              { n: 2, s: "M+", l: "Guests" },
            ].map((s) => (
              <motion.div key={s.l} variants={fadeUp}>
                <p className="font-display text-4xl font-semibold text-brand-800"><Counter to={s.n} suffix={s.s} /></p>
                <p className="text-sm text-ink/55">{s.l}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

export function Guides() {
  return (
    <section className="container-x py-12">
      <div className="relative overflow-hidden rounded-[40px] bg-brand-800 px-8 py-16 text-white sm:px-14">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-600/50 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow !text-accent-400">Travel guides</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">Local guides, written by people who live there</h2>
            <p className="mt-5 max-w-md text-white/70">
              Hidden beaches, the café the locals love, the best time to see the view without the crowds. Free with every booking.
            </p>
            <Link href="/hotels" className="btn-accent mt-8">Find your stay <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal delay={0.2}>
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto w-full max-w-md"
            >
              <Image src="/images/guides.png" alt="Illustrated travel guide" width={599} height={542} sizes="(min-width: 640px) 448px, 100vw" className="h-auto w-full drop-shadow-2xl" />
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const t = testimonials[i];

  const go = (d: number) => {
    setDir(d);
    setI((p) => (p + d + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [i]);

  return (
    <section id="reviews" className="container-x scroll-mt-28 py-28">
      <SectionHead eyebrow="Testimonials" title="Loved by travellers everywhere">
        <div className="flex gap-3">
          <button aria-label="Previous review" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button aria-label="Next review" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full bg-brand-700 text-white transition hover:bg-brand-800">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </SectionHead>

      <div className="relative mt-12 grid min-h-[340px] gap-10 overflow-hidden rounded-[40px] bg-white p-8 shadow-sm ring-1 ring-ink/5 sm:p-12 lg:grid-cols-[1fr_1.5fr]">
        <div className="relative hidden overflow-hidden rounded-3xl lg:block">
          <Photo src="/images/testimonial.png" alt="" sizes="460px" className="absolute inset-0" imgClassName="object-top" />
        </div>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={i}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.6, ease }}
            className="flex flex-col justify-center"
          >
            <Quote className="h-12 w-12 text-accent-500" />
            <div className="mt-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} className="h-5 w-5 fill-accent-400 text-accent-400" />
              ))}
            </div>
            <p className="mt-5 font-display text-2xl leading-snug sm:text-3xl">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-8 flex items-center gap-4">
              <Photo src={t.avatar} alt={t.name} sizes="56px" className="relative h-14 w-14 rounded-full ring-4 ring-brand-50" />
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-sm text-ink/55">{t.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-6 right-8 flex gap-2">
          {testimonials.map((_, k) => (
            <motion.span key={k} animate={{ width: k === i ? 28 : 8, opacity: k === i ? 1 : 0.3 }} className="h-2 rounded-full bg-brand-700" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="container-x">
      <Reveal>
        <div className="relative overflow-hidden rounded-[40px]">
          <Photo src={img("1469474968028-56623f02e42e")} alt="" sizes="(min-width: 1280px) 1216px, 100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/60 to-transparent" />
          <div className="relative max-w-xl px-8 py-20 text-white sm:px-14">
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">Your next adventure is one click away</h2>
            <p className="mt-4 text-white/75">Members save up to 25% on selected stays. No fees, no catch.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/hotels" className="btn-accent px-7 py-4">Book a stay</Link>
              <Link href="/bookings" className="inline-flex items-center rounded-full px-7 py-4 text-sm font-semibold ring-1 ring-white/40 transition hover:bg-white hover:text-ink">
                View my trips
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
