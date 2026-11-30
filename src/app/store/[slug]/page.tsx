import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BowDivider } from "@/components/Bow";
import { ProductCard } from "@/components/ProductCard";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { categoryName } from "@/data/categories";
import { products } from "@/data/products";
import { availabilityLabel } from "@/data/types";
import { formatPrice, messages } from "@/lib/whatsapp";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/store/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: `${product.name} in Rohtak`,
    description: `${product.name} (${categoryName(product.category)}) at The Shoki Store, Rohtak. Enquire on WhatsApp for price and availability.`,
    alternates: { canonical: `/store/${slug}` },
    ...(product.image ? { openGraph: { images: [product.image] } } : {}),
    // Sample entries should not be indexed.
    ...(product.placeholder ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ProductPage({ params }: PageProps<"/store/[slug]">) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const price = formatPrice(product.price);
  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .concat(products.filter((p) => p.slug !== product.slug && p.category !== product.category))
    .slice(0, 4);

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-14 px-4 pt-4 md:px-8 md:pt-8">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold tracking-wide text-claret-2">
        <Link href="/store" className="hover:text-claret">
          ← All products
        </Link>
      </nav>

      <div className="flex flex-col gap-8 lg:flex-row lg:gap-14">
        <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-sand lg:w-[48%]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.imageAlt ?? product.name}
              fill
              preload
            fetchPriority="high"
              sizes="(min-width: 1024px) 48vw, 92vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-claret-2">
              Photo coming soon
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-6 lg:py-6">
          <div className="flex flex-col gap-3">
            <Link
              href={`/store/category/${product.category}`}
              className="text-[11px] font-semibold tracking-[0.22em] uppercase hover:text-claret-2 md:text-xs"
            >
              {categoryName(product.category)}
            </Link>
            <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-6xl">{product.name}</h1>
            <p className="flex flex-wrap items-center gap-3 text-lg">
              <b>{price ?? "Price on WhatsApp"}</b>
              <span className="rounded-full bg-sand px-3 py-1.5 text-xs font-semibold tracking-wide">
                {availabilityLabel[product.availability]}
              </span>
            </p>
            <p className="text-sm text-claret-2">Price and availability are confirmed on WhatsApp.</p>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-claret/30 pt-6 text-[15px]">
            <dt className="font-semibold">Category</dt>
            <dd>{categoryName(product.category)}</dd>
            {product.brand && (
              <>
                <dt className="font-semibold">Brand</dt>
                <dd>{product.brand}</dd>
              </>
            )}
            {product.country && (
              <>
                <dt className="font-semibold">Made in</dt>
                <dd>{product.country}</dd>
              </>
            )}
          </dl>

          {product.description && <p className="max-w-lg text-[15px] leading-relaxed">{product.description}</p>}

          <div className="flex flex-wrap gap-3">
            <WhatsAppButton message={messages.product(product.name, price)} />
            <SaveButton id={`product:${product.slug}`} name={product.name} variant="button" />
            <ShareButton title={product.name} />
          </div>
        </div>
      </div>

      <BowDivider />

      <section aria-labelledby="related-title" className="flex flex-col gap-6">
        <h2 id="related-title" className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
          You may also like
        </h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5">
          {related.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
