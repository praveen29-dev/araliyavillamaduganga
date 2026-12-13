import { Hero } from "@/components/hero";
import { RoomsSection } from "@/components/home/rooms";
import { BoatSafariSection } from "@/components/home/boat-safari";
import { DayOutSection } from "@/components/home/day-out";
import { WeddingsSection } from "@/components/home/weddings";
import { RestaurantSection } from "@/components/home/restaurant";
import { TestimonialsSection } from "@/components/home/testimonials";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <Hero />
      <RoomsSection />
      <BoatSafariSection />
      <DayOutSection />
      <WeddingsSection />
      <RestaurantSection />
      <TestimonialsSection />
      <SiteFooter />
    </>
  );
}
