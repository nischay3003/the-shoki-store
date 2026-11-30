import { Button } from "@/components/Button";
import { OpenBadge } from "@/components/OpenBadge";
import { ShopMap } from "@/components/ShopMap";
import { instagramUrl, phoneDisplay, phoneUrl, site } from "@/data/site";

export function VisitUs() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 md:px-8" aria-labelledby="visit-title">
      <div className="flex flex-col gap-4 md:flex-row md:gap-5">
        <div className="flex flex-col gap-3 rounded-3xl bg-sand p-6 md:flex-1 md:rounded-[28px] md:p-9">
          <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">VISIT US</span>
          <h2 id="visit-title" className="font-serif text-[32px] font-semibold leading-[1.05] md:text-[40px]">
            Come say hello in Rohtak
          </h2>
          <p className="text-[15px] leading-relaxed">{site.address}</p>
          <p className="text-[15px] leading-relaxed">{site.hours}</p>
          <a href={phoneUrl} className="inline-flex min-h-11 items-center self-start text-[17px] font-semibold underline underline-offset-4">
            {phoneDisplay}
          </a>
          <OpenBadge className="self-start rounded-full bg-cream px-4 py-2" />
          <div className="mt-1 flex flex-wrap gap-2.5">
            <Button href={site.mapsUrl} external>
              Get directions
            </Button>
            <Button href={phoneUrl} variant="outline">
              Call the shop
            </Button>
            <Button href={instagramUrl} external variant="outline">
              @{site.instagramHandle}
            </Button>
          </div>
        </div>
        <ShopMap className="min-h-[320px] md:flex-1" />
      </div>
    </section>
  );
}
