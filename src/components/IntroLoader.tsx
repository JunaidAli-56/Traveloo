"use client";

import { Plane } from "lucide-react";
import { useEffect } from "react";
import { finishIntro, useIntroDone } from "@/lib/intro";
import { INTRO_KEY } from "@/lib/introKey";

const MIN_MS = 700; // long enough not to flicker on a fast connection
const MAX_MS = 2500; // counted from when the page was opened; never hold people longer

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, Math.max(0, ms)));

const imageReady = (image: HTMLImageElement) =>
  image.complete
    ? Promise.resolve()
    : new Promise<void>((r) => {
        image.addEventListener("load", () => r(), { once: true });
        image.addEventListener("error", () => r(), { once: true });
      });

/**
 * Branded loader. It is part of the server HTML and animated with CSS only, so it
 * shows before any JavaScript arrives. It lifts when the main photo is ready.
 */
export default function IntroLoader() {
  const done = useIntroDone();

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-seen")) {
      finishIntro();
      return;
    }
    let cancelled = false;
    const images = [...document.querySelectorAll<HTMLImageElement>("img[data-critical]")];
    const ready = Promise.all([...images.map(imageReady), wait(MIN_MS - performance.now())]);
    Promise.race([ready, wait(MAX_MS - performance.now())]).then(() => {
      if (cancelled) return;
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        // Storage can be blocked; the loader simply plays again next time.
      }
      finishIntro();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="intro" data-done={done || undefined} role="status" aria-label="Loading Traveloo">
      <div className="flex flex-col items-center">
        <span className="intro-orbit relative grid h-24 w-24 place-items-center">
          <span className="absolute inset-0 rounded-full border-2 border-dashed border-brand-300" />
          <span className="intro-plane absolute inset-0">
            <span className="absolute -top-4 left-1/2 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-sand text-accent-500">
              <Plane className="h-6 w-6 rotate-45" />
            </span>
          </span>
          <span className="h-3 w-3 rounded-full bg-brand-600" />
        </span>
        <span className="mt-8 font-display text-3xl font-semibold tracking-tight">
          Travel<span className="text-accent-500">oo</span>
        </span>
        <span className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-ink/10">
          <span className="intro-bar block h-full rounded-full bg-brand-600" />
        </span>
      </div>
    </div>
  );
}
