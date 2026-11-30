import { site } from "@/data/site";

export function whatsappLink(message: string): string {
  const text = encodeURIComponent(message);
  const base = site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}`
    : "https://wa.me/";
  return `${base}?text=${text}`;
}

export const messages = {
  general: () => "Hi Shoki! I'd like to know more about your hampers.",
  hamper: (name: string, price?: string, url?: string) =>
    `Hi Shoki! I'm interested in the hamper "${name}"${price ? ` (${price})` : ""}. Is it available?${url ? ` ${url}` : ""}`,
  product: (name: string, price?: string, url?: string) =>
    `Hi Shoki! I'm interested in "${name}"${price ? ` (${price})` : ""}. Is it available?${url ? ` ${url}` : ""}`,
  list: (lines: string) => `Hi Shoki! Here is my list. Are these available?\n${lines}`,
  custom: (details: string) =>
    `Hi Shoki! I'd like a custom hamper.\n${details}`,
};

export function formatPrice(amount?: number): string | undefined {
  if (amount === undefined) return undefined;
  return `₹${amount.toLocaleString("en-IN")}`;
}
