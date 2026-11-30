import type { Hamper } from "@/data/types";

// Pure helpers, safe to use in client components.
export interface BudgetBand {
  slug: string;
  label: string;
  min: number;
  max: number;
}

export const budgetBands: BudgetBand[] = [
  { slug: "under-800", label: "Under ₹800", min: 0, max: 799 },
  { slug: "800-1199", label: "₹800 – ₹1,199", min: 800, max: 1199 },
  { slug: "1200-1999", label: "₹1,200 – ₹1,999", min: 1200, max: 1999 },
];

export function inBand(h: Pick<Hamper, "price">, band: BudgetBand): boolean {
  return h.price !== undefined && h.price >= band.min && h.price <= band.max;
}
