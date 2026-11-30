import Link from "next/link";
import { collections, tintClass } from "@/data/collections";
import { site } from "@/data/site";

export function DiscoverBand() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 md:px-8" aria-labelledby="discover-title">
      <div className="flex flex-col gap-6 rounded-3xl bg-claret p-6 text-cream md:flex-row md:items-center md:justify-between md:gap-8 md:rounded-[28px] md:p-11">
        <div className="flex flex-col gap-2.5 md:flex-1">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-gold md:text-xs">DISCOVER</span>
          <h2 id="discover-title" className="font-serif text-[32px] font-semibold leading-[1.05] md:text-[44px]">
            Shop by mood, occasion, budget or country
          </h2>
        </div>
        <ul className="flex flex-wrap gap-2 md:flex-1 md:gap-2.5">
          {collections.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/discover/${c.type}/${c.slug}`}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-xs font-semibold tracking-wide uppercase text-claret hover:bg-gold md:text-[13px] ${tintClass[c.tint]}`}
              >
                {c.name}
              </Link>
            </li>
          ))}
          {site.activeFestival && (
            <li>
              <Link
                href="/discover"
                className="inline-flex min-h-11 items-center rounded-full bg-gold px-4 text-xs font-semibold tracking-wide uppercase text-claret md:text-[13px]"
              >
                {site.activeFestival}
              </Link>
            </li>
          )}
          <li>
            <Link
              href="/discover"
              className="inline-flex min-h-11 items-center rounded-full border border-sand px-4 text-xs font-semibold tracking-wide uppercase text-sand hover:bg-sand hover:text-claret md:text-[13px]"
            >
              Budget &amp; country →
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
