import Image from "next/image";
import Link from "next/link";
import { SaveButton } from "@/components/SaveButton";
import { categoryName } from "@/data/categories";
import { availabilityLabel, type Product } from "@/data/types";
import { formatPrice } from "@/lib/whatsapp";

export function ProductCard({ product, sizes, headingLevel = 3 }: { product: Product; sizes?: string; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as const;
  const price = formatPrice(product.price);
  return (
    <div className="card relative">
    <Link href={`/store/${product.slug}`} className="group flex flex-col gap-2.5">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-sand">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.imageAlt ?? product.name}
            fill
            sizes={sizes ?? "(min-width: 1024px) 25vw, 50vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-3 text-center text-xs leading-relaxed text-claret-2">
            Photo coming soon
          </div>
        )}
        {product.isNew && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-claret px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-cream">
            NEW
          </span>
        )}
      </div>
      <span className="text-[11px] font-semibold tracking-[0.18em] text-claret-2 uppercase">
        {categoryName(product.category)}
      </span>
      <Heading className="font-serif text-xl font-semibold leading-[1.08] md:text-2xl">{product.name}</Heading>
      <p className="text-sm">
        <b>{price ?? "Price on WhatsApp"}</b>
        <span className="text-claret-2"> · {availabilityLabel[product.availability]}</span>
      </p>
    </Link>
      <SaveButton id={`product:${product.slug}`} name={product.name} />
    </div>
  );
}
