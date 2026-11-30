"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import type { CatalogItem } from "@/lib/catalog-types";
import { search } from "@/lib/search";
import { formatPrice, whatsappLink } from "@/lib/whatsapp";

const suggestions = ["Birthday gift", "Something sweet", "Cold drinks", "Chips", "Under ₹500"];

/** Drops down from the header. Results update while typing, nothing is sent anywhere. */
export function SearchPanel({ items, onPick }: { items: CatalogItem[]; onPick: () => void }) {
  const [query, setQuery] = useState("");
  const typed = query.trim();
  const { matches, closest, note } = search(items, query);
  // Never a blank panel: near misses first, otherwise the featured hampers.
  const fallback = closest.length > 0 ? closest : items.filter((i) => i.featured).slice(0, 4);
  const results = matches.length > 0 ? matches : typed ? fallback : [];

  return (
    <div id="search-panel" className="absolute inset-x-0 top-full border-y border-claret/20 bg-cream shadow-[0_16px_32px_rgba(76,24,40,0.18)]">
      <search className="mx-auto flex max-h-[70dvh] max-w-[720px] flex-col gap-3 px-4 py-4">
        <div className="relative">
          <label htmlFor="site-search" className="sr-only">
            Search hampers and products
          </label>
          <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            id="site-search"
            type="search"
            autoFocus
            autoComplete="off"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hampers, chocolates, snacks…"
            className="min-h-12 w-full rounded-full border-[1.5px] border-claret bg-transparent pl-11 pr-4 text-base placeholder:text-claret-2"
          />
        </div>

        {!typed && (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Popular searches">
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => setQuery(s)} className="min-h-11 rounded-full bg-sand px-4 text-xs font-semibold tracking-wide">
                {s}
              </button>
            ))}
          </div>
        )}

        <p className="sr-only" aria-live="polite">
          {typed ? `${matches.length} results` : ""}
        </p>

        {typed && note && <p className="text-[13px] font-semibold">{note}</p>}

        {typed && matches.length === 0 && (
          <p className="text-sm leading-relaxed">
            No exact match for &ldquo;{typed}&rdquo;.{" "}
            <a
              href={whatsappLink(`Hi Shoki! Do you have "${typed}" in store?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-4"
            >
              Ask us on WhatsApp
            </a>
            <span className="mt-2 block text-[11px] font-semibold tracking-[0.22em]">
              {closest.length > 0 ? "CLOSEST WE FOUND" : "POPULAR HAMPERS"}
            </span>
          </p>
        )}

        {results.length > 0 && (
          <ul className="flex flex-col overflow-y-auto overscroll-contain">
            {results.map((r) => (
              <li key={r.id}>
                <Link href={r.href} onClick={onPick} className="flex items-center gap-3 border-b border-claret/10 py-2.5 hover:bg-sand/50">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-sand">
                    {r.image && <Image src={r.image} alt="" fill sizes="56px" className="object-cover" />}
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="font-serif text-xl font-semibold leading-tight">{r.name}</span>
                    <span className="text-xs text-claret-2">
                      {r.label} · {formatPrice(r.price) ?? "Price on WhatsApp"}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </search>
    </div>
  );
}
