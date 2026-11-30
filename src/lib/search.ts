import words from "@/content/search-words.json";

// Smart keyword search that runs entirely in the browser. It understands everyday words
// (src/content/search-words.json), forgives small spelling mistakes and reads budgets like "under 500".

export interface Searchable {
  name: string;
  /** Lower-case words search looks through. */
  keywords: string;
  price?: number;
}

export interface SearchResult<T> {
  /** Real matches. Empty when nothing fits. */
  matches: T[];
  /** Near misses to offer when there are no real matches. */
  closest: T[];
  /** How the words were understood, e.g. "Showing results for chocolate · under ₹500". */
  note: string;
}

interface Budget {
  min?: number;
  max?: number;
}

const clean = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const singular = (word: string) => (word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word);
const tokens = (text: string) => clean(text).split(" ").filter(Boolean).map(singular);

const ignored = new Set(words.ignore.map(singular));
// Longest phrases first, so "cold drink" wins over "drink".
const phrases = words.groups
  .flatMap((g) => g.say.map((say) => ({ say: tokens(say), find: g.find })))
  .sort((a, b) => b.say.length - a.say.length);

function readBudget(query: string): { rest: string; budget: Budget } {
  let rest = query.toLowerCase().replace(/(\d),(?=\d)/g, "$1").replace(/₹|\brs\.?(?=\s*\d)/g, " ");
  const budget: Budget = {};
  const take = (pattern: RegExp, apply: (m: RegExpMatchArray) => void) => {
    const match = rest.match(pattern);
    if (!match) return;
    apply(match);
    rest = rest.replace(match[0], " ");
  };
  // Three digits or more, so names like "50-50" are not read as prices.
  take(/(?:between\s+)?\b(\d{3,6})\s*(?:-|to|and)\s*(\d{3,6})\b/, (m) => {
    budget.min = Math.min(+m[1], +m[2]);
    budget.max = Math.max(+m[1], +m[2]);
  });
  take(/\b(?:under|below|within|up ?to|less than|max|budget(?: of)?)\s*(\d{2,6})\b/, (m) => (budget.max = +m[1]));
  take(/\b(?:above|over|more than|min(?:imum)?)\s*(\d{2,6})\b/, (m) => (budget.min = +m[1]));
  take(/\b(\d{3,6})\s*(?:rupees|rs|budget|or less)\b/, (m) => (budget.max = +m[1]));
  return { rest, budget };
}

/** Number of single-letter slips between two words. Swapped neighbours count as one. */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/** The known word a misspelt one most likely meant. Short words are left alone. */
function correct(word: string, vocabulary: string[]): string {
  if (word.length < 4 || /\d/.test(word) || vocabulary.some((v) => v.startsWith(word))) return word;
  const allowed = word.length >= 7 ? 2 : 1;
  let best = word;
  let bestScore = allowed + 1;
  for (const v of vocabulary) {
    // People rarely mistype the first letter, and insisting on it stops "mango" becoming "tango".
    if (v[0] !== word[0] || Math.abs(v.length - word.length) > allowed) continue;
    const score = distance(word, v);
    if (score < bestScore) [best, bestScore] = [v, score];
  }
  return best;
}

/** Splits the query into ideas. An item must satisfy every idea, by any one of its alternatives. */
function ideas(list: string[]): string[][] {
  const out: string[][] = [];
  for (let i = 0; i < list.length; ) {
    const phrase = phrases.find((p) => p.say.every((w, n) => list[i + n] === w));
    if (phrase) {
      out.push([phrase.say.join(" "), ...phrase.find]);
      i += phrase.say.length;
    } else {
      if (!ignored.has(list[i])) out.push([list[i]]);
      i += 1;
    }
  }
  return out;
}

/** True when each word of the term begins some word of the item. */
const has = (itemWords: string[], term: string) => tokens(term).every((t) => itemWords.some((w) => w.startsWith(t)));

export function search<T extends Searchable>(items: T[], query: string): SearchResult<T> {
  if (!clean(query)) return { matches: [], closest: [], note: "" };

  const { rest, budget } = readBudget(query);
  const indexed = items.map((item) => ({ item, words: tokens(item.keywords), name: tokens(item.name) }));
  const vocabulary = [...new Set([...indexed.flatMap((i) => i.words), ...phrases.flatMap((p) => p.say), ...ignored])];

  const typed = tokens(rest);
  const fixed = typed.map((w) => correct(w, vocabulary));
  const wanted = ideas(fixed);
  const hasBudget = budget.min !== undefined || budget.max !== undefined;
  const affordable = (item: T) =>
    !hasBudget || (item.price !== undefined && item.price >= (budget.min ?? 0) && item.price <= (budget.max ?? Infinity));

  const scored = indexed.map((entry) => ({
    ...entry,
    met: wanted.filter((alternatives) => alternatives.some((term) => has(entry.words, term))).length,
    // Items named after what was typed come first.
    named: wanted.filter(([typedWord]) => has(entry.name, typedWord)).length,
  }));
  const order = (a: (typeof scored)[number], b: (typeof scored)[number]) => b.met - a.met || b.named - a.named;

  const understood = wanted.length > 0 || hasBudget;
  const matches = understood
    ? scored.filter((s) => s.met === wanted.length && affordable(s.item)).sort(order).map((s) => s.item)
    : [];

  let closest: T[] = [];
  if (matches.length === 0) {
    const partial = scored.filter((s) => s.met > 0);
    const withinBudget = partial.filter((s) => affordable(s.item));
    if (withinBudget.length > 0) closest = withinBudget.sort(order).map((s) => s.item);
    else if (partial.length > 0) {
      // Right kind of thing, wrong price: nearest prices first.
      const target = budget.max ?? budget.min ?? 0;
      const gap = (item: T) => (item.price === undefined ? Infinity : Math.abs(item.price - target));
      closest = partial.sort((a, b) => order(a, b) || gap(a.item) - gap(b.item)).map((s) => s.item);
    }
    closest = closest.slice(0, 6);
  }

  const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  const parts: string[] = [];
  if (fixed.some((w, i) => w !== typed[i])) parts.push(`Showing results for “${fixed.join(" ")}”`);
  if (budget.min !== undefined && budget.max !== undefined) parts.push(`${rupees(budget.min)} to ${rupees(budget.max)}`);
  else if (budget.max !== undefined) parts.push(`Up to ${rupees(budget.max)}`);
  else if (budget.min !== undefined) parts.push(`${rupees(budget.min)} and above`);

  return { matches, closest, note: parts.join(" · ") };
}
