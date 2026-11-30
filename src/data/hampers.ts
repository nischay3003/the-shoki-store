import { loadFolder } from "@/lib/content";
import type { Hamper } from "./types";

// Content lives in src/content/hampers/*.json (edited through /admin or by hand).
export const hampers = loadFolder<Omit<Hamper, "slug">>("hampers") as Hamper[];
export const featuredHampers = hampers.filter((h) => h.featured);
