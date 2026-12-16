import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getHotel, hotels } from "@/lib/data";
import { BookingSkeleton } from "@/components/Skeletons";
import BookingFlow from "./BookingFlow";

export function generateStaticParams() {
  return hotels.map((h) => ({ id: h.id }));
}

export const metadata = { title: "Complete your booking — Traveloo" };

export default async function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const hotel = getHotel((await params).id);
  if (!hotel) notFound();
  return (
    <Suspense fallback={<BookingSkeleton />}>
      <BookingFlow hotel={hotel} />
    </Suspense>
  );
}
