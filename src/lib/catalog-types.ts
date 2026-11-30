/** The few facts about a hamper or product that search and My List need in the browser. */
export interface CatalogItem {
  /** "hamper:slug" or "product:slug". */
  id: string;
  name: string;
  href: string;
  /** "Gift hamper" or the product's category name. */
  label: string;
  image?: string;
  price?: number;
  availability: string;
  /** Lower-case words search looks through. */
  keywords: string;
  /** Shown first when a search finds nothing. */
  featured?: boolean;
}

/** Words a product can be found by. */
export const productKeywords = (p: { name: string; brand?: string; category: string; country?: string; collections: string[] }, categoryLabel: string) =>
  [p.name, p.brand, categoryLabel, p.category, p.country, ...p.collections].filter(Boolean).join(" ").toLowerCase();
