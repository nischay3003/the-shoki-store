import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HamperCard } from "@/components/HamperCard";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { allCollectionRefs, itemsFor, resolveCollection, typeLabel } from "@/lib/collections";
import { messages } from "@/lib/whatsapp";

export function generateStaticParams() {
  return allCollectionRefs().map((c) => ({ type: c.type, slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/discover/[type]/[slug]">): Promise<Metadata> {
  const { type, slug } = await params;
  const ref = resolveCollection(type, slug);
  if (!ref) return {};
  const { hampers, products } = itemsFor(ref);
  const title =
    ref.type === "budget" ? `Gift hampers ${ref.name} in Rohtak` : `${ref.name} gift hampers & snacks in Rohtak`;
  return {
    title,
    description: `${ref.name}: gift hampers and snacks from The Shoki Store, Rohtak. Enquire on WhatsApp or visit the store.`,
    alternates: { canonical: `/discover/${type}/${slug}` },
    // Thin pages stay out of search results until they have content.
    ...(hampers.length + products.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function CollectionPage({ params }: PageProps<"/discover/[type]/[slug]">) {
  const { type, slug } = await params;
  const ref = resolveCollection(type, slug);
  if (!ref) notFound();
  const { hampers, products } = itemsFor(ref);
  const empty = hampers.length + products.length === 0;

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 pt-6 md:px-8 md:pt-10">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold tracking-wide text-claret-2">
        <Link href="/discover" className="hover:text-claret">
          ← Discover
        </Link>
      </nav>
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold tracking-[0.22em] uppercase md:text-xs">{typeLabel[ref.type]}</span>
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">{ref.name}</h1>
      </header>

      {hampers.length > 0 && (
        <section aria-labelledby="h-title" className="flex flex-col gap-5">
          <h2 id="h-title" className="font-serif text-3xl font-semibold">Hampers</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-5 lg:grid-cols-4">
            {hampers.map((h) => (
              <li key={h.slug}>
                <HamperCard hamper={h} sizes="(min-width: 1024px) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {products.length > 0 && (
        <section aria-labelledby="p-title" className="flex flex-col gap-5">
          <h2 id="p-title" className="font-serif text-3xl font-semibold">Products</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
            {products.map((p) => (
              <li key={p.slug}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {empty && (
        <div className="flex flex-col items-start gap-4 rounded-3xl bg-sand p-8">
          <p className="font-serif text-3xl font-semibold leading-tight">Nothing listed here yet.</p>
          <p className="max-w-md text-[15px] leading-relaxed">
            We can often put something together for this. Tell us what you have in mind.
          </p>
          <WhatsAppButton message={messages.general()}>Ask on WhatsApp</WhatsAppButton>
        </div>
      )}
    </div>
  );
}
