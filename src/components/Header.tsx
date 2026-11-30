"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, X } from "lucide-react";
import { navLinks, phoneUrl } from "@/data/site";
import type { CatalogItem } from "@/lib/catalog-types";
import { useMyList } from "@/lib/my-list";
import { messages, whatsappLink } from "@/lib/whatsapp";
import { OpenBadge } from "./OpenBadge";
import { SearchPanel } from "./SearchPanel";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header({ catalog }: { catalog: CatalogItem[] }) {
  const pathname = usePathname();
  // Remembers which page a panel was opened on, so navigating closes it without an effect.
  const [panel, setPanel] = useState<{ name: "menu" | "search"; on: string } | null>(null);
  const current = panel?.on === pathname ? panel.name : null;
  const open = current === "menu";
  const searching = current === "search";
  const toggle = (name: "menu" | "search") => setPanel(current === name ? null : { name, on: pathname });
  const saved = useMyList().items.reduce((n, i) => n + (catalog.some((c) => c.id === i.id) ? 1 : 0), 0);

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanel(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [current]);

  const icon = "relative inline-flex size-11 items-center justify-center rounded-full border-[1.5px] border-claret";

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-5">
        <Link href="/" className="flex shrink-0 items-center gap-2 md:gap-3">
          <Image src="/images/brand/bow.png" alt="" width={640} height={501} loading="eager" sizes="72px" className="h-10 w-auto md:h-14" />
          <Image src="/images/brand/wordmark.png" alt="The Shoki Store" width={720} height={371} loading="eager" sizes="108px" className="h-10 w-auto md:h-14" />
          <span className="sr-only"> home</span>
        </Link>

        <nav aria-label="Main" className="hidden gap-4 whitespace-nowrap text-[12px] font-semibold tracking-[0.06em] uppercase lg:flex xl:gap-7 xl:text-[13px] xl:tracking-[0.08em]">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`py-1 hover:text-claret-2 ${isActive(l.href) ? "border-b-2 border-claret" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(messages.general())}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-claret px-5 text-[13px] font-semibold tracking-wide text-cream hover:bg-claret-2 sm:inline-flex lg:hidden xl:inline-flex"
          >
            <WhatsAppIcon /> WhatsApp us
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <button
            type="button"
            aria-label={searching ? "Close search" : "Search"}
            aria-expanded={searching}
            aria-controls="search-panel"
            onClick={() => toggle("search")}
            className={`${icon} ${searching ? "bg-claret text-cream" : ""}`}
          >
            {searching ? <X size={20} /> : <Search size={20} />}
          </button>
          <Link href="/my-list" aria-label={`My List, ${saved} saved`} aria-current={isActive("/my-list") ? "page" : undefined} className={`${icon} ${isActive("/my-list") ? "bg-claret text-cream" : ""}`}>
            <Heart size={20} />
            {saved > 0 && (
              // A new key replays the bounce each time the count changes.
              <span key={saved} aria-hidden="true" className="count-pop absolute -right-1.5 -top-1.5 flex min-w-5 items-center justify-center rounded-full bg-claret px-1 text-[11px] font-semibold leading-5 text-cream ring-2 ring-cream">
                {saved}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => toggle("menu")}
            className={`${icon} lg:hidden`}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className="flex min-h-8 items-center justify-center gap-3 border-t border-claret/10 px-4">
        <OpenBadge />
        <a href={phoneUrl} className="inline-flex min-h-8 items-center text-xs font-semibold underline underline-offset-4">
          Call
        </a>
        <Link href="/visit" className="inline-flex min-h-8 items-center text-xs font-semibold underline underline-offset-4">
          Visit us
        </Link>
      </div>

      {searching && <SearchPanel items={catalog} onPick={() => setPanel(null)} />}

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-claret/20 bg-cream px-4 pb-6 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="block border-b border-claret/10 py-4 font-serif text-2xl font-semibold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/custom-hamper" className="block py-4 font-serif text-2xl font-semibold">
                Custom hamper
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
