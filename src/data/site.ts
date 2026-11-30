// Business details. The editable values live in src/content/site.json (also editable at /admin).
import siteJson from "@/content/site.json";

export const site = {
  name: "The Shoki Store",
  tagline: "Gifts that mean more",
  city: "Rohtak, Haryana",
  ...siteJson,
};

// Shop phone for calls, kept separate from the WhatsApp number so either can change alone.
const digits = site.phone.replace(/\D/g, "").slice(-10);
export const phoneUrl = `tel:+91${digits}`;
export const phoneDisplay = `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;

export const instagramUrl = `https://instagram.com/${site.instagramHandle}`;

export const navLinks = [
  { href: "/hampers", label: "Hampers" },
  { href: "/store", label: "Store" },
  { href: "/discover", label: "Discover" },
  { href: "/new-arrivals", label: "New arrivals" },
  { href: "/about", label: "About" },
  { href: "/visit", label: "Visit us" },
] as const;
