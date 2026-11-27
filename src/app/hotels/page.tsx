import { Suspense } from "react";
import HotelsBrowser from "./HotelsBrowser";

export const metadata = { title: "Hotels — Traveloo" };

export default function HotelsPage() {
  return (
    <Suspense>
      <HotelsBrowser />
    </Suspense>
  );
}
