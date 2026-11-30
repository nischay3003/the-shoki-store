// SERVER ONLY. Reads content files at build time. Never import this from a "use client" file.
import fs from "node:fs";
import path from "node:path";
import overridesJson from "@/content/overrides.json";
import type { Availability } from "@/data/types";

/** Quick changes from the Google Sheet (written by scripts/sync-sheet.mjs). Keyed by slug. */
export interface Override {
  availability?: Availability;
  price?: number | null;
  isNew?: boolean;
  hide?: boolean;
}
const overrides = overridesJson as Record<string, Override>;

interface Base {
  slug: string;
  name: string;
  availability: Availability;
  price?: number;
  isNew?: boolean;
  order?: number;
}

/** Loads every src/content/<folder>/*.json as one item. The file name is the slug. */
export function loadFolder<T extends Omit<Base, "slug">>(folder: string): (T & { slug: string })[] {
  const dir = path.join(process.cwd(), "src/content", folder);
  if (!fs.existsSync(dir)) return [];
  const items: (T & { slug: string })[] = [];

  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".json")) continue;
    const slug = file.slice(0, -".json".length);
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8")) as T;
      const o = overrides[slug];
      if (o?.hide) continue;
      const merged = { ...raw, slug } as T & { slug: string };
      // Forms leave cleared fields as "" or null. Treat those as "not set".
      for (const key of Object.keys(merged) as (keyof typeof merged)[]) {
        if (merged[key] === "" || merged[key] === null) delete merged[key];
      }
      if (o?.availability) merged.availability = o.availability;
      if (o && "price" in o) {
        if (o.price === null) delete merged.price;
        else if (typeof o.price === "number") merged.price = o.price;
      }
      if (typeof o?.isNew === "boolean") merged.isNew = o.isNew;
      items.push(merged);
    } catch (err) {
      // One broken file must never take the whole site down.
      console.warn(`[content] Skipping ${folder}/${file}: ${(err as Error).message}`);
    }
  }

  return items.sort((a, b) => (a.order ?? 1000) - (b.order ?? 1000) || a.name.localeCompare(b.name));
}
