import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/ProductCard";
import { StoreBrowser } from "@/components/StoreBrowser";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Snacks, chocolates & imported products in Rohtak",
  description:
    "Shop snacks, chocolates, confectionery, cookies, beverages, nuts and imported products in Rohtak at The Shoki Store. Browse the range, then enquire on WhatsApp or visit us.",
  alternates: { canonical: "/store" },
};

export default function StorePage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 pt-6 md:px-8 md:pt-10">
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">STORE</span>
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">
          Snacks, chocolates &amp; imported finds in Rohtak.
        </h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-claret-2 md:text-lg">
          Browse what we stock at The Shoki Store: chocolates and confectionery, imported snacks, cookies, beverages and
          nuts. Availability changes, so confirm on WhatsApp or drop by the store.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-[13px] font-semibold">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/store/category/${c.slug}`} className="inline-block py-2 underline underline-offset-4 hover:text-claret-2">
                {c.seoTitle}
              </Link>
            </li>
          ))}
        </ul>
      </header>

      <Suspense
        fallback={
          <div className="flex flex-col gap-8">
            <div className="min-h-[300px]" aria-hidden />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
              {products.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} headingLevel={2} />
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <StoreBrowser products={products} />
      </Suspense>
    </div>
  );
}
