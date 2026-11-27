import { notFound } from "next/navigation";
import { getHotel, hotels } from "@/lib/data";
import HotelDetail from "./HotelDetail";

export function generateStaticParams() {
  return hotels.map((h) => ({ id: h.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const hotel = getHotel((await params).id);
  return { title: hotel ? `${hotel.name} — Traveloo` : "Hotel not found — Traveloo" };
}

export default async function HotelPage({ params }: { params: Promise<{ id: string }> }) {
  const hotel = getHotel((await params).id);
  if (!hotel) notFound();
  return <HotelDetail hotel={hotel} />;
}
