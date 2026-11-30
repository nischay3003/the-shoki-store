import type { Collection } from "./types";

// Moods and occasions from the PRD. Owner can add, rename or remove.
export const collections: Collection[] = [
  { slug: "movie-night", name: "Movie Night", type: "mood", tint: "lilac" },
  { slug: "chai-pe-charcha", name: "Chai Pe Charcha", type: "mood", tint: "lilac" },
  { slug: "picnic-fiesta", name: "Picnic Fiesta", type: "mood", tint: "lilac" },
  { slug: "coffee-and-chocolate", name: "Coffee & Chocolate", type: "mood", tint: "lilac" },
  { slug: "sweet-and-spicy", name: "Sweet & Spicy", type: "mood", tint: "lilac" },
  { slug: "birthday", name: "Birthday", type: "occasion", tint: "blush" },
  { slug: "anniversary", name: "Anniversary", type: "occasion", tint: "blush" },
];

export const tintClass = {
  lilac: "bg-lilac",
  blush: "bg-blush",
  sand: "bg-sand",
} as const;
