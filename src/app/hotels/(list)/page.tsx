import { Suspense } from "react";
import { HotelsSkeleton } from "@/components/Skeletons";
import HotelsBrowser from "./HotelsBrowser";

export const metadata = { title: "Hotels — Traveloo" };

export default function HotelsPage() {
  return (
    <Suspense fallback={<HotelsSkeleton />}>
      <HotelsBrowser />
    </Suspense>
  );
}
