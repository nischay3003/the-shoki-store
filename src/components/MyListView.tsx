"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/Button";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { CatalogItem } from "@/lib/catalog-types";
import { MAX_QTY, myList, useMyList } from "@/lib/my-list";
import { formatPrice, messages, whatsappLink } from "@/lib/whatsapp";

const never = () => () => {};

const localDate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function MyListView({ catalog }: { catalog: CatalogItem[] }) {
  const list = useMyList();
  const inBrowser = useSyncExternalStore(never, () => true, () => false);
  const [confirmClear, setConfirmClear] = useState(false);

  if (!inBrowser) return <p className="text-sm text-claret-2">Opening your list…</p>;

  // Items since removed from the site are left out.
  const rows = list.items.flatMap(({ id, qty }) => {
    const item = catalog.find((c) => c.id === id);
    return item ? [{ ...item, qty }] : [];
  });

  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-3xl bg-sand p-8">
        <p className="font-serif text-3xl font-semibold leading-tight">Your list is empty.</p>
        <p className="max-w-md text-[15px] leading-relaxed">
          Tap the heart on any hamper or product to save it here, then send everything to us in one message.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/hampers">Browse hampers</Button>
          <Button href="/store" variant="outline">
            Browse the store
          </Button>
        </div>
      </div>
    );
  }

  const priced = rows.filter((r) => r.price !== undefined);
  const total = priced.reduce((sum, r) => sum + r.price! * r.qty, 0);
  const unpriced = rows.length - priced.length;
  const today = localDate(new Date());
  // A date saved on an earlier visit may have passed.
  const date = list.date >= today ? list.date : "";

  const message = () => {
    const lines = rows.map((r) => {
      const price = formatPrice(r.price);
      return `${r.qty} x ${r.name}${price ? ` (${price} each)` : ""}\n${window.location.origin}${r.href}`;
    });
    if (date) lines.push(`Needed by: ${new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}`);
    if (list.note.trim()) lines.push(`Note: ${list.note.trim()}`);
    return messages.list(lines.join("\n"));
  };

  const step = "inline-flex size-11 items-center justify-center rounded-full border-[1.5px] border-claret disabled:opacity-30";
  const field = "min-h-12 w-full rounded-2xl border-[1.5px] border-claret bg-transparent px-4 text-base placeholder:text-claret-2";

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
      <ul className="flex flex-col lg:flex-[3]">
        {rows.map((r) => (
          <li key={r.id} className="flex gap-4 border-b border-claret/20 py-4 first:pt-0">
            <Link href={r.href} tabIndex={-1} aria-hidden="true" className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-sand">
              {r.image && <Image src={r.image} alt="" fill sizes="96px" className="object-cover" />}
            </Link>
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex flex-col">
                <Link href={r.href} className="font-serif text-2xl font-semibold leading-tight hover:text-claret-2">
                  {r.name}
                </Link>
                <span className="text-[13px] text-claret-2">
                  {formatPrice(r.price) ?? "Price on WhatsApp"} · {r.availability}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className={step} disabled={r.qty <= 1} onClick={() => myList.setQty(r.id, r.qty - 1)} aria-label={`One less ${r.name}`}>
                  <Minus size={16} />
                </button>
                <span className="min-w-8 text-center font-semibold" aria-label={`Quantity of ${r.name}`}>
                  {r.qty}
                </span>
                <button type="button" className={step} disabled={r.qty >= MAX_QTY} onClick={() => myList.setQty(r.id, r.qty + 1)} aria-label={`One more ${r.name}`}>
                  <Plus size={16} />
                </button>
                <button type="button" onClick={() => myList.remove(r.id)} aria-label={`Remove ${r.name}`} className="ml-auto inline-flex size-11 items-center justify-center rounded-full hover:bg-sand">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-4 rounded-3xl bg-sand p-6 lg:sticky lg:top-40 lg:flex-[2]">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="needed-by" className="text-[11px] font-semibold tracking-[0.22em]">
            NEEDED BY (OPTIONAL)
          </label>
          <input id="needed-by" type="date" min={today} value={date} onChange={(e) => myList.setDetails({ date: e.target.value })} className={field} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="list-note" className="text-[11px] font-semibold tracking-[0.22em]">
            NOTE (OPTIONAL)
          </label>
          <textarea
            id="list-note"
            rows={3}
            maxLength={300}
            value={list.note}
            onChange={(e) => myList.setDetails({ note: e.target.value })}
            placeholder="Gift wrap, occasion, anything to swap…"
            className={`${field} py-3`}
          />
        </div>

        <div className="border-t border-claret/30 pt-4" aria-live="polite">
          {priced.length > 0 && (
            <p className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-semibold">Estimate</span>
              <b className="text-2xl">{formatPrice(total)}</b>
            </p>
          )}
          <p className="text-[13px] leading-relaxed text-claret-2">
            {unpriced > 0 && `${unpriced} ${unpriced === 1 ? "item has" : "items have"} no listed price. `}
            Final price and availability are confirmed on WhatsApp.
          </p>
        </div>

        <a
          // Rebuilt on every change, so the message always matches the list.
          href={whatsappLink(message())}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-claret px-6 text-sm font-semibold tracking-wide text-cream hover:bg-claret-2"
        >
          <WhatsAppIcon /> Send my list on WhatsApp
        </a>

        <button
          type="button"
          onClick={() => (confirmClear ? (myList.clear(), setConfirmClear(false)) : setConfirmClear(true))}
          onBlur={() => setConfirmClear(false)}
          className="min-h-11 self-center text-[13px] font-semibold underline underline-offset-4"
        >
          {confirmClear ? "Tap again to empty the list" : "Empty the list"}
        </button>
      </div>
    </div>
  );
}
