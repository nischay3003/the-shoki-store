"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { categories, categoryName } from "@/data/categories";
import { availabilityLabel, type Availability, type Product } from "@/data/types";
import { productKeywords } from "@/lib/catalog-types";
import { search } from "@/lib/search";
import { messages } from "@/lib/whatsapp";

// Search and filters live in the URL (?q=...&category=...&availability=...) so views are shareable.
export function StoreBrowser({ products }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const q = (params.get("q") ?? "").trim();
  const category = params.get("category");
  const availability = params.get("availability") as Availability | null;

  function setParam(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (!value || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  // The same smart search as the header box.
  const found = q
    ? search(
        products.map((p) => ({ name: p.name, price: p.price, keywords: productKeywords(p, categoryName(p.category)), product: p })),
        q,
      )
    : null;
  const pool = found ? found.matches.map((m) => m.product) : products;
  const visible = pool.filter(
    (p) => (!category || p.category === category) && (!availability || p.availability === availability),
  );
  const filtered = Boolean(q || category || availability);

  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-4 text-xs font-semibold tracking-wide uppercase transition-colors ${
      active ? "bg-claret text-cream" : "border-[1.5px] border-claret text-claret hover:bg-sand"
    }`;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="store-search" className="text-[11px] font-semibold tracking-[0.22em]">
            SEARCH
          </label>
          <input
            id="store-search"
            type="search"
            defaultValue={q}
            placeholder="Chocolates, imported snacks, brand…"
            onChange={(e) => setParam("q", e.target.value.trim() || null)}
            className="min-h-12 w-full max-w-xl rounded-full border-[1.5px] border-claret bg-transparent px-5 text-[15px] placeholder:text-claret-2"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Category">
          <span className="mr-1 text-[11px] font-semibold tracking-[0.22em]">CATEGORY</span>
          {categories.map((c) => (
            <button key={c.slug} type="button" aria-pressed={category === c.slug} onClick={() => setParam("category", c.slug)} className={chip(category === c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Availability">
          <span className="mr-1 text-[11px] font-semibold tracking-[0.22em]">AVAILABILITY</span>
          {(["in-stock", "limited"] as const).map((a) => (
            <button key={a} type="button" aria-pressed={availability === a} onClick={() => setParam("availability", a)} className={chip(availability === a)}>
              {availabilityLabel[a]}
            </button>
          ))}
        </div>
        {filtered && (
          <button type="button" onClick={() => router.replace(pathname, { scroll: false })} className="self-start text-[13px] font-semibold underline underline-offset-4">
            Clear search &amp; filters
          </button>
        )}
      </div>

      <p className="text-sm text-claret-2" aria-live="polite">
        {found?.note && <span className="block font-semibold text-claret">{found.note}</span>}
        {visible.length} {visible.length === 1 ? "product" : "products"}
      </p>

      {visible.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {visible.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} headingLevel={2} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-3xl bg-sand p-8">
          <p className="font-serif text-3xl font-semibold leading-tight">Can&apos;t find it here?</p>
          <p className="max-w-md text-[15px] leading-relaxed">
            Our shelves change often. Ask us on WhatsApp and we&apos;ll tell you what&apos;s in store.
          </p>
          <WhatsAppButton message={messages.general()}>Ask on WhatsApp</WhatsAppButton>
        </div>
      )}
    </div>
  );
}
