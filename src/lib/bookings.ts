"use client";

import { useSyncExternalStore } from "react";

export type Booking = {
  id: string;
  hotelId: string;
  hotelName: string;
  city: string;
  image: string;
  room: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  total: number;
  guestName: string;
  email: string;
  createdAt: string;
};

const KEY = "traveloo:bookings";
const listeners = new Set<() => void>();
let cache: Booking[] | null = null;
const EMPTY: Booking[] = [];

function read(): Booking[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    cache = [];
  }
  return cache!;
}

function write(next: Booking[]) {
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

export function addBooking(b: Booking) {
  write([b, ...read()]);
}

export function cancelBooking(id: string) {
  write(read().filter((b) => b.id !== id));
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useBookings() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export const nightsBetween = (a: string, b: string) => {
  const d = (new Date(b).getTime() - new Date(a).getTime()) / 86_400_000;
  return Number.isFinite(d) && d > 0 ? Math.round(d) : 0;
};

export const isoDate = (offsetDays: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
};

export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
