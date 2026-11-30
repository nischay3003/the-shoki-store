// Pulls quick changes from the owner's Google Sheet into src/content/overrides.json.
// Runs automatically before `npm run build` (prebuild). It NEVER fails the build: if the sheet is
// unreachable or looks wrong, the previous overrides are kept.
//
// Set SHEET_CSV_URL to the sheet's "Publish to web > CSV" link (or a local .csv path for testing).
//
// Sheet columns (header row required, extra columns ignored):
//   slug | availability | price | new | hide
import fs from "node:fs";
import path from "node:path";

const OUT = "src/content/overrides.json";
const url = process.env.SHEET_CSV_URL;

if (!url) {
  console.log("[sheet] SHEET_CSV_URL not set. Keeping existing overrides.");
  process.exit(0);
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some((x) => x.trim() !== "")) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  return rows;
}

const AVAILABILITY = {
  available: "in-stock", "in stock": "in-stock", "in-stock": "in-stock",
  limited: "limited", "limited stock": "limited", low: "limited",
  ask: "ask", "on request": "ask", "ask for availability": "ask",
  "out of stock": "out-of-stock", "out-of-stock": "out-of-stock", out: "out-of-stock",
  "sold out": "out-of-stock", unavailable: "out-of-stock",
};
const YES = new Set(["yes", "y", "true", "1", "x"]);
const NO = new Set(["no", "n", "false", "0"]);

const slugExists = (slug) =>
  ["hampers", "products"].some((d) => fs.existsSync(path.join("src/content", d, `${slug}.json`)));

try {
  let text;
  if (/^https?:\/\//.test(url)) {
    const res = await fetch(url, { redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    text = await res.text();
  } else {
    text = fs.readFileSync(url, "utf8");
  }

  const rows = parseCSV(text);
  const header = (rows[0] ?? []).map((h) => h.trim().toLowerCase());
  const col = (name) => header.indexOf(name);
  if (col("slug") === -1) {
    throw new Error('no "slug" column. Is the sheet published as CSV?');
  }

  const overrides = {};
  const warn = (line, msg) => console.warn(`[sheet] row ${line}: ${msg}`);

  rows.slice(1).forEach((r, i) => {
    const line = i + 2;
    const get = (name) => (col(name) === -1 ? "" : (r[col(name)] ?? "").trim());
    const slug = get("slug");
    if (!slug) return;
    if (!slugExists(slug)) {
      warn(line, `"${slug}" is not a hamper or product. Ignored.`);
      return;
    }
    const o = {};

    const a = get("availability").toLowerCase();
    if (a) {
      if (AVAILABILITY[a]) o.availability = AVAILABILITY[a];
      else warn(line, `unknown availability "${a}". Use: available, limited, ask or out of stock.`);
    }

    const p = get("price");
    if (p) {
      if (["-", "none", "ask", "clear"].includes(p.toLowerCase())) o.price = null;
      else {
        const n = Number(p.replace(/[₹,\s]|rs\.?/gi, ""));
        if (Number.isFinite(n) && n >= 0) o.price = n;
        else warn(line, `price "${p}" is not a number.`);
      }
    }

    const nw = get("new").toLowerCase();
    if (nw) {
      if (YES.has(nw)) o.isNew = true;
      else if (NO.has(nw)) o.isNew = false;
      else warn(line, `"new" should be yes or no, got "${nw}".`);
    }

    if (YES.has(get("hide").toLowerCase())) o.hide = true;

    if (Object.keys(o).length) overrides[slug] = o;
  });

  fs.writeFileSync(OUT, JSON.stringify(overrides, null, 2) + "\n");
  console.log(`[sheet] Applied ${Object.keys(overrides).length} row(s) from the sheet.`);
} catch (err) {
  console.warn(`[sheet] Could not read the sheet: ${err.message}. Keeping previous overrides.`);
}
process.exit(0);
