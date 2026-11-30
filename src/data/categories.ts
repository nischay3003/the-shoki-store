export interface Category {
  slug: string;
  name: string;
  /** Used in page titles, e.g. "Chocolates in Rohtak". */
  seoTitle: string;
  /** Short, factual blurb. No claims we cannot back up. */
  blurb: string;
}

export const categories: Category[] = [
  {
    slug: "chocolates",
    name: "Chocolates",
    seoTitle: "Chocolates in Rohtak",
    blurb: "Chocolates for gifting and for treating yourself, available at our Rohtak store.",
  },
  {
    slug: "snacks",
    name: "Namkeen & chips",
    seoTitle: "Namkeen, chips & snacks in Rohtak",
    blurb: "Namkeen, chips and everyday snacks, from familiar favourites to new finds.",
  },
  {
    slug: "imported-snacks",
    name: "Imported snacks",
    seoTitle: "Imported snacks in Rohtak",
    blurb: "Imported snacks and products from around the world, stocked at The Shoki Store in Rohtak.",
  },
  {
    slug: "cookies-biscuits",
    name: "Cookies & biscuits",
    seoTitle: "Cookies & biscuits in Rohtak",
    blurb: "Cookies and biscuits for tea time, gifting and everything in between.",
  },
  {
    slug: "beverages",
    name: "Beverages",
    seoTitle: "Beverages & drinks in Rohtak",
    blurb: "Drinks and beverages, from everyday favourites to something new to try.",
  },
  {
    slug: "nuts",
    name: "Nuts",
    seoTitle: "Nuts & dry fruits in Rohtak",
    blurb: "Nuts and dry fruits for snacking and for gift hampers.",
  },
  {
    slug: "seasonal",
    name: "Seasonal",
    seoTitle: "Seasonal gifting products in Rohtak",
    blurb: "Festival and seasonal picks for Diwali, Rakhi, Christmas and more. Changes through the year.",
  },
];

export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;
