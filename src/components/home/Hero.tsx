import Image from "next/image";
import { Bow } from "@/components/Bow";
import { Button } from "@/components/Button";
import { site } from "@/data/site";
import { PackTeaser } from "./PackTeaser";

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-4 pt-2 md:px-8 lg:flex-row lg:items-center lg:gap-12 lg:pt-6">
      <div className="order-2 flex flex-col gap-5 lg:order-1 lg:flex-1 lg:gap-6">
        <p className="hero-in flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] md:text-xs">
          <Bow className="bow-unroll h-10 w-12" /> GIFT HAMPERS · ROHTAK
        </p>
        <h1 className="hero-in [--step:1] font-serif text-[52px] font-semibold leading-[0.98] md:text-[88px] md:leading-[0.94] lg:text-[96px]">
          {site.tagline}.
        </h1>
        <p className="hero-in [--step:2] max-w-[480px] text-[15px] leading-relaxed text-claret-2 md:text-lg">
          Curated hampers, imported snacks and little surprises, tied with a bow. Visit the store, or ask us on
          WhatsApp and we&apos;ll wrap it your way.
        </p>
        <div className="hero-in [--step:3] flex flex-wrap gap-3">
          <Button href="/hampers">Browse hampers</Button>
          <Button href="/custom-hamper" variant="outline">
            Plan a custom hamper
          </Button>
        </div>
        <div className="hero-in [--step:4]">
          <PackTeaser />
        </div>
      </div>

      <div className="order-1 flex gap-4 lg:order-2 lg:flex-1 lg:items-end">
        <div className="hero-arch relative h-[520px] flex-1 overflow-hidden rounded-t-[200px] rounded-b-3xl bg-sand lg:h-[640px] lg:rounded-t-[260px]">
          <Image
            src="/images/hampers/shaan-o-shaukhat.jpg"
            alt="Shaan o Shaukhat hamper: a wooden crate with four gold-lidded jars and a Shoki bow flag"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 30vw, 92vw"
            className="object-cover object-[50%_62%]"
          />
        </div>
        <div className="hidden w-[38%] flex-col gap-4 lg:flex">
          <div className="hero-float relative h-[250px] overflow-hidden rounded-[20px] bg-sand">
            <Image
              src="/images/hampers/chai-pe-lambi-charcha.jpg"
              alt="Chai Pe Lambi Charcha hamper tray"
              fill
              sizes="20vw"
              className="object-cover object-[52%_50%]"
            />
          </div>
          <div className="hero-float hero-float-late relative h-[250px] overflow-hidden rounded-[20px] bg-sand">
            <Image
              src="/images/hampers/shaan-o-shaukhat-2.jpg"
              alt="Festive hamper with four jars and a pink lotus"
              fill
              sizes="20vw"
              className="object-cover object-[50%_55%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
