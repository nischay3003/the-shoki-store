import { BowDivider } from "@/components/Bow";
import { Hero } from "@/components/home/Hero";
import { HamperPackLazy } from "@/components/home/HamperPackLazy";
import { FeaturedHampers } from "@/components/home/FeaturedHampers";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { DiscoverBand } from "@/components/home/DiscoverBand";
import { NewOnShelf } from "@/components/home/NewOnShelf";
import { InstagramGrid } from "@/components/home/InstagramGrid";
import { VisitUs } from "@/components/home/VisitUs";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="flex flex-col gap-14 md:gap-20">
      <Hero />
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8">
        <BowDivider />
      </div>
      <HamperPackLazy />
      <FeaturedHampers />
      <CategoryStrip />
      <DiscoverBand />
      <NewOnShelf />
      <InstagramGrid />
      <VisitUs />
    </div>
  );
}
