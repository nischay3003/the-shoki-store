import Image from "next/image";
import Link from "next/link";
import { instagramUrl, navLinks, phoneDisplay, phoneUrl, site } from "@/data/site";
import { BowDivider } from "./Bow";

export function Footer() {
  return (
    <footer className="mt-24 pb-28 sm:pb-12">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <BowDivider />
        <div className="grid gap-10 pt-10 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Image src="/images/brand/bow.png" alt="" width={640} height={501} sizes="104px" className="h-20 w-auto" />
              <Image src="/images/brand/wordmark.png" alt="The Shoki Store" width={720} height={371} sizes="155px" className="h-20 w-auto" />
            </div>
            <p className="text-sm leading-relaxed text-claret-2">
              {site.tagline}. Curated hampers, imported snacks and gifting finds in {site.city}.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-2 text-sm font-semibold">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-claret-2">
                {l.label}
              </Link>
            ))}
            <Link href="/custom-hamper" className="hover:text-claret-2">Custom hamper</Link>
          </nav>
          <div className="flex flex-col gap-2 text-sm leading-relaxed">
            <span className="text-xs font-semibold tracking-[0.22em]">VISIT US</span>
            <span>{site.address}</span>
            <span>{site.hours}</span>
            <a href={phoneUrl} className="font-semibold underline underline-offset-4">
              {phoneDisplay}
            </a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              @{site.instagramHandle}
            </a>
          </div>
        </div>
        <p className="mt-10 text-xs leading-relaxed text-claret-2">
          Prices and availability are confirmed on WhatsApp. Photographs show real hampers; contents may vary slightly.
        </p>
      </div>
    </footer>
  );
}
