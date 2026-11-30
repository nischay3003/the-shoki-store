import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { hampers } from "@/data/hampers";
import { products } from "@/data/products";
import { allCollectionRefs, itemsFor } from "@/lib/collections";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/hampers", "/store", "/discover", "/new-arrivals", "/custom-hamper", "/about", "/visit"];
  return [
    ...staticPaths.map((p) => ({ url: abs(p), changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...hampers.map((h) => ({ url: abs(`/hampers/${h.slug}`), priority: 0.7 })),
    ...categories.map((c) => ({ url: abs(`/store/category/${c.slug}`), priority: 0.7 })),
    // Sample products are noindex, so they are left out of the sitemap too.
    ...products.filter((p) => !p.placeholder).map((p) => ({ url: abs(`/store/${p.slug}`), priority: 0.6 })),
    ...allCollectionRefs()
      .filter((c) => {
        const { hampers: h, products: p } = itemsFor(c);
        return h.length + p.length > 0;
      })
      .map((c) => ({ url: abs(`/discover/${c.type}/${c.slug}`), priority: 0.6 })),
  ];
}
