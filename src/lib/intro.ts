"use client";

import { useSyncExternalStore } from "react";

let done = false;
const listeners = new Set<() => void>();

export function finishIntro() {
  done = true;
  listeners.forEach((l) => l());
}

/** True once the intro loader is out of the way and entrance animations can play. */
export const useIntroDone = () =>
  useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => done,
    () => false
  );
