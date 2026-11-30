import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { newProducts } from "@/data/products";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "New arrivals: snacks, chocolates & imported products in Rohtak",
  description:
    "See what's new at The Shoki Store in Rohtak: freshly stocked snacks, chocolates, confectionery and imported products.",
  alternates: { canonical: "/new-arrivals" },
};

export default function NewArrivalsPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 pt-6 md:px-8 md:pt-10">
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">NEW ARRIVALS</span>
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">Freshly stocked.</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-claret-2 md:text-lg">
          The latest snacks, sweets and imported finds to reach our shelves in Rohtak.
        </p>
      </header>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
        {newProducts.map((p) => (
          <li key={p.slug}>
            <ProductCard product={p} headingLevel={2} />
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-start gap-4 rounded-3xl bg-sand p-8">
        <p className="font-serif text-3xl font-semibold leading-tight">Looking for something specific?</p>
        <WhatsAppButton message={messages.general()}>Ask on WhatsApp</WhatsAppButton>
      </div>
    </div>
  );
}
