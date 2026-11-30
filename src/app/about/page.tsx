import type { Metadata } from "next";
import Image from "next/image";
import { BowDivider } from "@/components/Bow";
import { Button } from "@/components/Button";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { about } from "@/data/about";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About The Shoki Store: gifting & snacks in Rohtak",
  description:
    "The Shoki Store is a gifting and snack store at Sonipat Stand Chowk, Rohtak, with gift hampers, chocolates, snacks and imported products.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-14 px-4 pt-6 md:px-8 md:pt-10">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
        <header className="flex flex-col gap-5 lg:flex-1">
          <Image
            src="/images/brand/badge.png"
            alt="The Shoki Store logo: Gifts that mean more"
            width={800}
            height={800}
            sizes="176px"
            className="size-36 md:size-44"
          />
          <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">ABOUT US</span>
          <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">{about.headline}</h1>
          <p className="max-w-xl text-[15px] leading-relaxed md:text-lg">{about.intro}</p>
          {about.story.map((p) => (
            <p key={p} className="max-w-xl text-[15px] leading-relaxed text-claret-2 md:text-lg">
              {p}
            </p>
          ))}
        </header>
        <div className="flex gap-4 lg:flex-1">
          <div className="relative h-[360px] flex-1 overflow-hidden rounded-t-[160px] rounded-b-3xl bg-sand md:h-[520px]">
            <Image
              src="/images/hampers/shaan-o-shaukhat.jpg"
              alt="Shaan o Shaukhat hamper in a wooden crate with four jars"
              fill
              sizes="(min-width: 1024px) 25vw, 45vw"
              className="object-cover object-[50%_62%]"
            />
          </div>
          <div className="relative mt-10 h-[320px] flex-1 overflow-hidden rounded-3xl bg-sand md:h-[460px]">
            <Image
              src="/images/hampers/snacks-attack.jpg"
              alt="Snacks Attack hamper in a gold-handled basket wrapped in lilac net"
              fill
              sizes="(min-width: 1024px) 25vw, 45vw"
              className="object-cover object-[50%_45%]"
            />
          </div>
        </div>
      </div>

      <BowDivider />

      <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
        {about.pillars.map((p) => (
          <li key={p.title} className="flex flex-col gap-2 rounded-3xl bg-sand p-7">
            <h2 className="font-serif text-3xl font-semibold leading-tight">{p.title}</h2>
            <p className="text-[15px] leading-relaxed">{p.text}</p>
          </li>
        ))}
      </ul>

      <section className="flex flex-col items-start gap-4 rounded-3xl bg-claret p-7 text-cream md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex flex-col gap-2">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">Come and say hello.</h2>
          <p className="max-w-lg text-[15px] leading-relaxed text-sand">
            Visit the store, or tell us what you&apos;re looking for on WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href="/visit" variant="sand">
            Visit us
          </Button>
          <WhatsAppButton message={messages.general()} variant="outline" className="border-cream text-cream hover:bg-cream hover:text-claret">
            WhatsApp us
          </WhatsAppButton>
        </div>
      </section>
    </div>
  );
}
