export type Availability = "in-stock" | "limited" | "ask" | "out-of-stock";

export const availabilityLabel: Record<Availability, string> = {
  "in-stock": "Available",
  limited: "Limited stock",
  ask: "Ask for availability",
  "out-of-stock": "Currently unavailable",
};

export interface Hamper {
  slug: string;
  name: string;
  image: string;
  imageAlt: string;
  /** Rupees. Leave undefined until the owner confirms the price. */
  price?: number;
  /** True while the price is a temporary stand-in. Must be false or removed before launch. */
  priceIsPlaceholder?: boolean;
  description?: string;
  availability: Availability;
  /** Collection slugs (moods, occasions). */
  collections: string[];
  featured?: boolean;
  /** Sort position, smaller first. Optional. */
  order?: number;
  /** Contents list. Add once the owner confirms what is inside. */
  contents?: string[];
}

export interface Collection {
  slug: string;
  name: string;
  type: "mood" | "occasion" | "budget" | "country";
  tint: "lilac" | "blush" | "sand";
}

export interface Product {
  slug: string;
  name: string;
  /** Category slug, see categories.ts. */
  category: string;
  brand?: string;
  image?: string;
  imageAlt?: string;
  /** Rupees. Optional: many products will say "price on WhatsApp". */
  price?: number;
  priceIsPlaceholder?: boolean;
  /** Country of origin. Only set once verified. */
  country?: string;
  description?: string;
  availability: Availability;
  collections: string[];
  isNew?: boolean;
  /** Sort position, smaller first. Optional. */
  order?: number;
  /** True for sample entries. Remove the product or the flag once real. */
  placeholder?: boolean;
}
