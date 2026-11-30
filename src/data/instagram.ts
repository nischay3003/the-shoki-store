// Six hand-picked posts. Editable at /admin, or in src/content/instagram.json.
// Leave image empty to show a "photo coming soon" tile.
import igJson from "@/content/instagram.json";

export interface InstagramPost {
  href: string;
  image?: string;
  alt: string;
}

export const instagramPosts: InstagramPost[] = igJson.posts.map((p) => ({
  href: p.href,
  image: p.image || undefined,
  alt: p.alt,
}));
