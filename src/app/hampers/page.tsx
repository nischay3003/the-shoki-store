import type { Metadata } from "next";
import { Suspense } from "react";
import { BowDivider } from "@/components/Bow";
import { Button } from "@/components/Button";
import { HamperBrowser } from "@/components/HamperBrowser";
import { HamperCard } from "@/components/HamperCard";
import { hampers } from "@/data/hampers";

export const metadata: Metadata = {
  title: "Gift hampers in Rohtak",
  description:
    "Browse The Shoki Store's curated gift hampers in Rohtak, including birthday, festive and custom hampers. Filter by budget, mood and occasion, then enquire on WhatsApp.",
  alternates: { canonical: "/hampers" },
};

export default function HampersPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 pt-6 md:px-8 md:pt-10">
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">HAMPERS</span>
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">Gift hampers, wrapped by hand.</h1>
        <p className="max-w-xl text-[15px] leading-relaxed text-claret-2 md:text-lg">
          Pick one that fits, or ask us to change what&apos;s inside. Prices and availability are confirmed on WhatsApp.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="flex flex-col gap-8">
            <div className="min-h-[120px]" aria-hidden />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 lg:grid-cols-4">
              {hampers.map((h) => (
                <li key={h.slug}>
                  <HamperCard hamper={h} sizes="(min-width: 1024px) 25vw, 50vw" headingLevel={2} />
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <HamperBrowser hampers={hampers} />
      </Suspense>

      <BowDivider />
      <section className="flex flex-col items-start gap-4 rounded-3xl bg-claret p-7 text-cream md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">Don&apos;t see the right one?</h2>
          <p className="max-w-lg text-[15px] leading-relaxed text-sand">
            Tell us the occasion, budget and who it&apos;s for, and we&apos;ll put a custom hamper together.
          </p>
        </div>
        <Button href="/custom-hamper" variant="sand">
          Plan a custom hamper
        </Button>
      </section>
    </div>
  );
}
