import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { messages } from "@/lib/whatsapp";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/store/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: category.seoTitle,
    description: `${category.blurb} Visit The Shoki Store in Rohtak or enquire on WhatsApp.`,
    alternates: { canonical: `/store/category/${slug}` },
  };
}

export default async function CategoryPage({ params }: PageProps<"/store/category/[slug]">) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  const items = products.filter((p) => p.category === category.slug);

  return (
    <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-10 px-4 pt-6 md:px-8 md:pt-10">
      <nav aria-label="Breadcrumb" className="text-xs font-semibold tracking-wide text-claret-2">
        <Link href="/store" className="hover:text-claret">
          ← All products
        </Link>
      </nav>
      <header className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold tracking-[0.22em] md:text-xs">CATEGORY</span>
        <h1 className="font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">{category.seoTitle}</h1>
        <p className="max-w-2xl text-[15px] leading-relaxed text-claret-2 md:text-lg">{category.blurb}</p>
      </header>

      {items.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} headingLevel={2} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-3xl bg-sand p-8">
          <p className="font-serif text-3xl font-semibold">Coming soon.</p>
          <WhatsAppButton message={messages.general()}>Ask what&apos;s in store</WhatsAppButton>
        </div>
      )}

      <nav aria-label="Other categories" className="flex flex-wrap gap-2">
        {categories
          .filter((c) => c.slug !== category.slug)
          .map((c) => (
            <Link
              key={c.slug}
              href={`/store/category/${c.slug}`}
              className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-claret px-4 text-xs font-semibold tracking-wide uppercase hover:bg-sand"
            >
              {c.name}
            </Link>
          ))}
      </nav>
    </div>
  );
}
