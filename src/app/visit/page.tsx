import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { OpenBadge } from "@/components/OpenBadge";
import { ShopMap } from "@/components/ShopMap";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { instagramUrl, phoneDisplay, phoneUrl, site } from "@/data/site";
import { messages } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Visit The Shoki Store: Sonipat Stand Chowk, Rohtak",
  description:
    "Find The Shoki Store at Sonipat Stand Chowk, near Shree Krishna Honda, Rohtak 124001. Open daily 8 am to 11 pm. Gift hampers, snacks, chocolates and imported products.",
  alternates: { canonical: "/visit" },
};

export default function VisitPage() {
  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 pt-6 md:px-8 md:pt-10">
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">VISIT US</span>
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">Come say hello in Rohtak.</h1>
      </header>

      <div className="flex flex-col gap-5 lg:flex-row">
        <div className="flex flex-col gap-6 rounded-3xl bg-sand p-7 md:p-9 lg:w-[40%]">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xs font-semibold tracking-[0.22em]">ADDRESS</h2>
            <address className="text-[17px] leading-relaxed not-italic">{site.address}</address>
          </div>
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xs font-semibold tracking-[0.22em]">HOURS</h2>
            <p className="text-[17px] leading-relaxed">{site.hours}</p>
            <OpenBadge className="self-start rounded-full bg-cream px-4 py-2" />
          </div>
          <div className="flex flex-col gap-1.5">
            <h2 className="text-xs font-semibold tracking-[0.22em]">PHONE</h2>
            <a href={phoneUrl} className="inline-flex min-h-11 items-center self-start text-[17px] font-semibold underline underline-offset-4">
              {phoneDisplay}
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={site.mapsUrl} external>
              Get directions
            </Button>
            <Button href={phoneUrl} variant="outline">
              Call the shop
            </Button>
            <WhatsAppButton message={messages.general()} variant="outline">
              WhatsApp us
            </WhatsAppButton>
            <Button href={instagramUrl} external variant="outline">
              @{site.instagramHandle}
            </Button>
          </div>
        </div>

        <ShopMap className="min-h-[320px] flex-1 lg:min-h-[420px]" />
      </div>

      <div className="flex min-h-[200px] items-center justify-center rounded-3xl border-[1.5px] border-dashed border-claret p-6 text-center text-[13px] leading-relaxed text-claret-2">
        Store photographs (coming soon)
      </div>
    </div>
  );
}
