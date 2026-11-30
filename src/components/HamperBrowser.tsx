"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { HamperCard } from "@/components/HamperCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { collections, tintClass } from "@/data/collections";
import type { Hamper } from "@/data/types";
import { budgetBands, inBand } from "@/lib/budget";
import { messages } from "@/lib/whatsapp";

// Filter state lives in the URL (?budget=...&collection=...) so filtered views are shareable.
export function HamperBrowser({ hampers }: { hampers: Hamper[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const budget = params.get("budget");
  const collection = params.get("collection");

  // Only offer collection chips that actually contain a hamper.
  const usedCollections = collections.filter((c) => hampers.some((h) => h.collections.includes(c.slug)));

  function setParam(key: string, value: string | null) {
    const next = new URLSearchParams(params.toString());
    if (!value || next.get(key) === value) next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const band = budgetBands.find((b) => b.slug === budget);
  const visible = hampers.filter(
    (h) => (!band || inBand(h, band)) && (!collection || h.collections.includes(collection)),
  );
  const filtered = Boolean(band || collection);

  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full px-4 text-xs font-semibold tracking-wide uppercase transition-colors ${
      active ? "bg-claret text-cream" : "border-[1.5px] border-claret text-claret hover:bg-sand"
    }`;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4" role="group" aria-label="Filter hampers">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-semibold tracking-[0.22em]">BUDGET</span>
          {budgetBands.map((b) => (
            <button key={b.slug} type="button" aria-pressed={budget === b.slug} onClick={() => setParam("budget", b.slug)} className={chip(budget === b.slug)}>
              {b.label}
            </button>
          ))}
        </div>
        {usedCollections.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold tracking-[0.22em]">MOOD &amp; OCCASION</span>
            {usedCollections.map((c) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={collection === c.slug}
                onClick={() => setParam("collection", c.slug)}
                className={`${chip(collection === c.slug)} ${collection === c.slug ? "" : tintClass[c.tint]} ${collection === c.slug ? "" : "border-transparent"}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
        {filtered && (
          <button
            type="button"
            onClick={() => router.replace(pathname, { scroll: false })}
            className="self-start text-[13px] font-semibold underline underline-offset-4"
          >
            Clear filters
          </button>
        )}
      </div>

      <p className="text-sm text-claret-2" aria-live="polite">
        {visible.length} {visible.length === 1 ? "hamper" : "hampers"}
      </p>

      {visible.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 lg:grid-cols-4">
          {visible.map((h) => (
            <li key={h.slug}>
              <HamperCard hamper={h} sizes="(min-width: 1024px) 25vw, 50vw" headingLevel={2} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-3xl bg-sand p-8">
          <p className="font-serif text-3xl font-semibold leading-tight">Nothing here yet.</p>
          <p className="max-w-md text-[15px] leading-relaxed">
            We can usually make one to match. Tell us what you have in mind.
          </p>
          <WhatsAppButton message={messages.general()}>Ask on WhatsApp</WhatsAppButton>
        </div>
      )}
    </div>
  );
}
