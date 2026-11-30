import Link from "next/link";
import { categories } from "@/data/categories";

// Crawlable, descriptive links to each category page. Good for visitors and for local search.
export function CategoryStrip() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 md:px-8" aria-labelledby="cat-title">
      <div className="flex flex-col gap-1.5">
        <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">SHOP BY CATEGORY</span>
        <h2 id="cat-title" className="font-serif text-[34px] font-semibold leading-[1.05] md:text-5xl">
          Snacks, sweets &amp; imported finds in Rohtak
        </h2>
        <p className="max-w-2xl pt-1 text-[15px] leading-relaxed text-claret-2 md:text-lg">
          Beyond hampers, The Shoki Store stocks chocolates and confectionery, cookies, beverages, nuts and imported
          products. Drop in at Sonipat Stand Chowk, or ask us on WhatsApp.
        </p>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {categories.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/store/category/${c.slug}`}
              className="flex min-h-24 flex-col justify-between gap-2 rounded-2xl bg-sand p-4 transition-colors hover:bg-gold md:min-h-32 md:p-5"
            >
              <span className="font-serif text-2xl font-semibold leading-[1.05] md:text-3xl">{c.name}</span>
              <span className="text-xs font-semibold tracking-wide">{c.seoTitle} →</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
