import { hampers } from "@/data/hampers";
import type { Hamper } from "@/data/types";

export { budgetBands, inBand, type BudgetBand } from "./budget";

export function getHamper(slug: string): Hamper | undefined {
  return hampers.find((h) => h.slug === slug);
}

export function relatedHampers(current: Hamper, limit = 3): Hamper[] {
  const others = hampers.filter((h) => h.slug !== current.slug);
  const shared = others.filter((h) => h.collections.some((c) => current.collections.includes(c)));
  const rest = others.filter((h) => !shared.includes(h));
  return [...shared, ...rest].slice(0, limit);
}
