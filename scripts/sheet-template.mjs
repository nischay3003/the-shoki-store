// Writes docs/sheet-template.csv: one row per hamper/product, ready to import into Google Sheets.
// Run: npm run sheet:template
import fs from "node:fs";
import path from "node:path";

const rows = [["name (for reference)", "slug", "availability", "price", "new", "hide"]];
const label = { "in-stock": "available", limited: "limited", ask: "ask", "out-of-stock": "out of stock" };
const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

for (const folder of ["hampers", "products"]) {
  const dir = path.join("src/content", folder);
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    const d = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    rows.push([d.name, file.slice(0, -5), label[d.availability] ?? "ask", d.price ?? "", d.isNew ? "yes" : "", ""]);
  }
}
fs.mkdirSync("docs", { recursive: true });
fs.writeFileSync("docs/sheet-template.csv", rows.map((r) => r.map(q).join(",")).join("\n") + "\n");
console.log(`Wrote docs/sheet-template.csv with ${rows.length - 1} rows.`);
