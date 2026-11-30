import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { newProducts } from "@/data/products";

export function NewOnShelf() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 md:px-8" aria-labelledby="new-title">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">NEW ON THE SHELF</span>
          <h2 id="new-title" className="font-serif text-[34px] font-semibold leading-[1.05] md:text-5xl">
            Freshly stocked, from here and abroad
          </h2>
        </div>
        <Link href="/new-arrivals" className="text-[13px] font-semibold tracking-wide hover:text-claret-2">
          See new arrivals →
        </Link>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 md:gap-x-4">
        {newProducts.slice(0, 4).map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} sizes="(min-width: 768px) 25vw, 50vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
