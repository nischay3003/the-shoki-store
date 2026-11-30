import "server-only";
import { categoryName } from "@/data/categories";
import { hampers } from "@/data/hampers";
import { products } from "@/data/products";
import { availabilityLabel } from "@/data/types";
import { productKeywords, type CatalogItem } from "./catalog-types";

export const catalog: CatalogItem[] = [
  ...hampers.map((h) => ({
    id: `hamper:${h.slug}`,
    name: h.name,
    href: `/hampers/${h.slug}`,
    label: "Gift hamper",
    image: h.image,
    price: h.price,
    availability: availabilityLabel[h.availability],
    keywords: [h.name, "gift hamper basket", ...h.collections, ...(h.contents ?? [])].join(" ").toLowerCase(),
    featured: h.featured,
  })),
  ...products.map((p) => ({
    id: `product:${p.slug}`,
    name: p.name,
    href: `/store/${p.slug}`,
    label: categoryName(p.category),
    image: p.image,
    price: p.price,
    availability: availabilityLabel[p.availability],
    keywords: productKeywords(p, categoryName(p.category)),
  })),
];
