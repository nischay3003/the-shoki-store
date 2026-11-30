import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BowDivider } from "@/components/Bow";
import { HamperCard } from "@/components/HamperCard";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { hampers } from "@/data/hampers";
import { availabilityLabel } from "@/data/types";
import { getHamper, relatedHampers } from "@/lib/hampers";
import { formatPrice, messages } from "@/lib/whatsapp";

export function generateStaticParams() {
  return hampers.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hampers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const hamper = getHamper(slug);
  if (!hamper) return {};
  return {
    title: hamper.name,
    description: `${hamper.name}: a gift hamper from The Shoki Store, Rohtak. Enquire on WhatsApp for price and availability.`,
    alternates: { canonical: `/hampers/${slug}` },
    openGraph: { images: [hamper.image] },
  };
}

export default async function HamperPage({ params }: PageProps<"/hampers/[slug]">) {
  const { slug } = await params;
  const hamper = getHamper(slug);
  if (!hamper) notFound();

  const price = formatPrice(hamper.price);
  const related = relatedHampers(hamper);

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-14 px-4 pt-4 md:px-8 md:pt-8">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold tracking-wide text-claret-2">
        <Link href="/hampers" className="hover:text-claret">
          ← All hampers
        </Link>
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row lg:gap-14">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-sand lg:w-[52%]">
          <Image
            src={hamper.image}
            alt={hamper.imageAlt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 50vw, 92vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col gap-6 lg:py-6">
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">GIFT HAMPER</span>
            <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-6xl">{hamper.name}</h1>
            <p className="flex flex-wrap items-center gap-3 text-lg">
              <b>{price ?? "Price on WhatsApp"}</b>
              <span className="rounded-full bg-sand px-3 py-1.5 text-xs font-semibold tracking-wide">
                {availabilityLabel[hamper.availability]}
              </span>
            </p>
            <p className="text-sm text-claret-2">Price and availability are confirmed on WhatsApp.</p>
          </div>

          {hamper.description && <p className="max-w-lg text-[15px] leading-relaxed">{hamper.description}</p>}

          <section aria-labelledby="contents-title" className="flex flex-col gap-3 border-t border-claret/30 pt-6">
            <h2 id="contents-title" className="text-xs font-semibold tracking-[0.22em]">
              WHAT&apos;S INSIDE
            </h2>
            {hamper.contents && hamper.contents.length > 0 ? (
              <ul className="flex list-disc flex-col gap-1.5 pl-5 text-[15px] leading-relaxed">
                {hamper.contents.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            ) : (
              <p className="max-w-lg text-[15px] leading-relaxed text-claret-2">
                The full contents list is coming soon. Ask us on WhatsApp and we&apos;ll tell you exactly what&apos;s in it,
                and swap anything you&apos;d like.
              </p>
            )}
          </section>

          <div className="flex flex-wrap gap-3">
            <WhatsAppButton message={messages.hamper(hamper.name, price)} />
            <SaveButton id={`hamper:${hamper.slug}`} name={hamper.name} variant="button" />
            <ShareButton title={hamper.name} />
          </div>
        </div>
      </div>

      <BowDivider />

      <section aria-labelledby="related-title" className="flex flex-col gap-6">
        <h2 id="related-title" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
          You may also like
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 lg:grid-cols-3">
          {related.map((h) => (
            <li key={h.slug}>
              <HamperCard hamper={h} sizes="(min-width: 1024px) 33vw, 50vw" />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
