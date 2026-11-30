import Link from "next/link";
import { HamperCard } from "@/components/HamperCard";
import { PackingHamperCard } from "@/components/home/PackingHamperCard";
import { featuredHampers } from "@/data/hampers";

export function FeaturedHampers() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 md:px-8" aria-labelledby="featured-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">FEATURED HAMPERS</span>
          <h2 id="featured-title" className="font-serif text-[34px] font-semibold leading-[1.05] md:text-5xl">
            Pick a mood, we&apos;ll wrap it.
          </h2>
        </div>
        <Link href="/hampers" className="text-[13px] font-semibold tracking-wide hover:text-claret-2">
          View all hampers →
        </Link>
      </div>
      <ul className="-mx-4 mt-6 flex snap-x scroll-pl-4 gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
        {featuredHampers.map((h) => (
          <li key={h.slug} className="w-[230px] shrink-0 snap-start md:w-auto">
            {/* This hamper has product cut-outs, so its card can pack itself. */}
            {h.slug === "snacks-attack" ? <PackingHamperCard hamper={h} /> : <HamperCard hamper={h} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
