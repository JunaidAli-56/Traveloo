import Hero from "@/components/home/Hero";
import { Cta, Destinations, Guides, Marquee, PopularHotels, Testimonials, WhyUs } from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Destinations />
      <PopularHotels />
      <WhyUs />
      <Guides />
      <Testimonials />
      <Cta />
    </>
  );
}
