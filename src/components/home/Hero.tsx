"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Play, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import Photo from "@/components/Photo";
import { SplitText } from "@/components/Reveal";
import SearchBar from "@/components/SearchBar";
import { img } from "@/lib/data";
import { useIntroDone } from "@/lib/intro";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone(); // entrance animations wait for the intro loader
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.3]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative px-3 pt-24">
      <motion.div
        initial={{ clipPath: "inset(8% 8% 8% 8% round 48px)" }}
        animate={ready ? { clipPath: "inset(0% 0% 0% 0% round 32px)" } : undefined}
        transition={{ duration: 1.4, ease }}
        className="relative mx-auto h-[92vh] min-h-[640px] sm:h-[86vh] max-w-[1600px] overflow-hidden rounded-[32px]"
      >
        <motion.div style={{ scale: imgScale, y: imgY }} className="absolute inset-0">
          <Photo
            src={img("1514282401047-d79a71a590e8")}
            alt="Overwater villas above a turquoise lagoon"
            sizes="100vw"
            quality={45}
            priority
            critical
            className="absolute inset-0"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/10 to-ink/60" />

        <motion.div style={{ y: textY, opacity: textOpacity }} className="container-x relative flex h-full flex-col justify-center pb-24 text-white">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.1, duration: 0.8, ease }}
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur-md ring-1 ring-white/25"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-400" />
            Over 12,000 hand-picked stays
          </motion.span>

          <h1 className="max-w-4xl font-display text-[2.15rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
            <SplitText play={ready} text="Explore the world," delay={0.15} />
            <br />
            <SplitText play={ready} text="stay somewhere" delay={0.4} className="italic text-brand-200" />
            <SplitText play={ready} text="unforgettable." delay={0.6} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.85, duration: 0.8, ease }}
            className="mt-6 max-w-xl text-base text-white/85 sm:text-lg"
          >
            From lagoon villas to Alpine lodges — find the perfect hotel, compare rooms, and book in under two minutes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 1, duration: 0.8, ease }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a href="#popular" className="btn-accent px-7 py-4 text-base">Start exploring</a>
            <Link href="/hotels" className="group flex items-center gap-3 text-sm font-semibold">
              <span className="relative grid h-12 w-12 place-items-center rounded-full bg-white text-brand-800">
                <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
                <Play className="relative h-4 w-4 fill-current" />
              </span>
              Browse all hotels
            </Link>
          </motion.div>
        </motion.div>

        {/* floating glass cards */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={ready ? { opacity: 1, x: 0 } : undefined}
          transition={{ delay: 1.15, duration: 0.9, ease }}
          className="absolute right-8 top-32 hidden xl:block"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 rounded-2xl bg-white/15 p-4 text-white ring-1 ring-white/25 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <Photo src={img("1533105079780-92b9be482077")} alt="" sizes="56px" className="relative h-14 w-14 rounded-xl" />
              <div>
                <p className="text-sm font-semibold">Caldera Cliff Suites</p>
                <p className="flex items-center gap-1 text-xs text-white/75">
                  <Star className="h-3 w-3 fill-accent-400 text-accent-400" /> 4.9 · Santorini
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-white/70">Just booked</span>
              <span className="font-semibold">$310 / night</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={ready ? { opacity: 1, x: 0 } : undefined}
          transition={{ delay: 1.35, duration: 0.9, ease }}
          className="absolute bottom-36 right-24 hidden xl:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-2xl"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-700">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Free cancellation</p>
              <p className="text-xs text-ink/55">on most rooms</p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ delay: 0.75, duration: 1, ease }}
        className="container-x relative z-10 -mt-16"
      >
        <SearchBar />
      </motion.div>
    </section>
  );
}
