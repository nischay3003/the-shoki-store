import type { Metadata } from "next";
import Link from "next/link";
import { collections, tintClass } from "@/data/collections";
import { categories } from "@/data/categories";
import { budgetBands } from "@/lib/hampers";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Discover gifts by mood, occasion & budget in Rohtak",
  description:
    "Find the right gift hamper or snack in Rohtak by mood, occasion, budget or imported products. The Shoki Store, Sonipat Stand Chowk.",
  alternates: { canonical: "/discover" },
};

const pill = "inline-flex min-h-11 items-center rounded-full px-4 text-xs font-semibold tracking-wide uppercase text-claret hover:bg-gold";

export default function DiscoverPage() {
  const moods = collections.filter((c) => c.type === "mood");
  const occasions = collections.filter((c) => c.type === "occasion");

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-12 px-4 pt-6 md:px-8 md:pt-10">
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">DISCOVER</span>
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">Start with the feeling.</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-claret-2 md:text-lg">
          Not sure what to gift? Browse by mood, occasion or budget, or explore imported products stocked in Rohtak.
        </p>
      </header>

      {site.activeFestival && (
        <div className="rounded-3xl bg-gold p-6 text-claret">
          <p className="text-[11px] font-semibold tracking-[0.22em]">THIS SEASON</p>
          <p className="font-serif text-4xl font-semibold">{site.activeFestival}</p>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <section aria-labelledby="mood-title" className="flex flex-col gap-4 rounded-3xl bg-sand p-7">
          <h2 id="mood-title" className="font-serif text-3xl font-semibold">By mood</h2>
          <ul className="flex flex-wrap gap-2">
            {moods.map((c) => (
              <li key={c.slug}>
                <Link href={`/discover/mood/${c.slug}`} className={`${pill} ${tintClass[c.tint]}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="occasion-title" className="flex flex-col gap-4 rounded-3xl bg-sand p-7">
          <h2 id="occasion-title" className="font-serif text-3xl font-semibold">By occasion</h2>
          <ul className="flex flex-wrap gap-2">
            {occasions.map((c) => (
              <li key={c.slug}>
                <Link href={`/discover/occasion/${c.slug}`} className={`${pill} ${tintClass[c.tint]}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="budget-title" className="flex flex-col gap-4 rounded-3xl bg-sand p-7">
          <h2 id="budget-title" className="font-serif text-3xl font-semibold">By budget</h2>
          <ul className="flex flex-wrap gap-2">
            {budgetBands.map((b) => (
              <li key={b.slug}>
                <Link href={`/discover/budget/${b.slug}`} className={`${pill} bg-cream`}>{b.label}</Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="imported-title" className="flex flex-col gap-4 rounded-3xl bg-claret p-7 text-cream">
          <h2 id="imported-title" className="font-serif text-3xl font-semibold">Imported products</h2>
          <p className="text-[15px] leading-relaxed text-sand">
            Snacks and finds from other countries. Browse by country once origins are confirmed.
          </p>
          <Link href="/store/category/imported-snacks" className="inline-flex min-h-11 w-fit items-center rounded-full bg-sand px-4 text-xs font-semibold tracking-wide uppercase text-claret hover:bg-gold">
            Imported snacks in Rohtak →
          </Link>
        </section>
      </div>

      <section aria-labelledby="cats-title" className="flex flex-col gap-4">
        <h2 id="cats-title" className="font-serif text-3xl font-semibold">Or shop by category</h2>
        <ul className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/store/category/${c.slug}`} className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-claret px-4 text-xs font-semibold tracking-wide uppercase hover:bg-sand">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
