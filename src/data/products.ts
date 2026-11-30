import fs from "node:fs";
import path from "node:path";
import type { Product } from "./types";
import { loadFolder } from "@/lib/content";

// Content lives in src/content/products/*.json (edited through /admin or by hand).
// Entries with "placeholder": true are samples.
//
// Photos: save a picture as public/images/products/<slug>.jpg (or .jpeg, .png, .webp), where <slug>
// is the product's "slug". It is picked up automatically, no code or JSON change needed.
const dir = path.join(process.cwd(), "public/images/products");
const exts = ["jpg", "jpeg", "png", "webp"];

function photoFor(slug: string): string | undefined {
  for (const ext of exts) {
    if (fs.existsSync(path.join(dir, `${slug}.${ext}`))) return `/images/products/${slug}.${ext}`;
  }
  return undefined;
}

export const products: Product[] = loadFolder<Omit<Product, "slug">>("products").map((p) => {
  if (p.image) return p;
  const image = photoFor(p.slug);
  return image ? { ...p, image, imageAlt: p.imageAlt ?? p.name } : p;
});
export const newProducts = products.filter((p) => p.isNew);
