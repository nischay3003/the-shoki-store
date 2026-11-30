import { collections } from "@/data/collections";
import { hampers } from "@/data/hampers";
import { products } from "@/data/products";
import type { Hamper, Product } from "@/data/types";
import { budgetBands, inBand } from "@/lib/hampers";

export type CollectionType = "mood" | "occasion" | "budget";

export interface CollectionRef {
  type: CollectionType;
  slug: string;
  name: string;
}

export function allCollectionRefs(): CollectionRef[] {
  return [
    ...collections
      .filter((c): c is typeof c & { type: "mood" | "occasion" } => c.type === "mood" || c.type === "occasion")
      .map((c) => ({ type: c.type, slug: c.slug, name: c.name })),
    ...budgetBands.map((b) => ({ type: "budget" as const, slug: b.slug, name: b.label })),
  ];
}

export function resolveCollection(type: string, slug: string): CollectionRef | undefined {
  return allCollectionRefs().find((c) => c.type === type && c.slug === slug);
}

export function itemsFor(ref: CollectionRef): { hampers: Hamper[]; products: Product[] } {
  if (ref.type === "budget") {
    const band = budgetBands.find((b) => b.slug === ref.slug)!;
    return { hampers: hampers.filter((h) => inBand(h, band)), products: [] };
  }
  return {
    hampers: hampers.filter((h) => h.collections.includes(ref.slug)),
    products: products.filter((p) => p.collections.includes(ref.slug)),
  };
}

export const typeLabel: Record<CollectionType, string> = {
  mood: "Mood",
  occasion: "Occasion",
  budget: "Budget",
};
