// Sjekker at src/i18n/nb.json og en.json har like nøkler. Kjør: npm run check:i18n
import { readFileSync } from "node:fs";
const load = (l) => JSON.parse(readFileSync(new URL(`../src/i18n/${l}.json`, import.meta.url), "utf8"));
const nb = Object.keys(load("nb")), en = Object.keys(load("en"));
const missing = nb.filter((k) => !en.includes(k)), extra = en.filter((k) => !nb.includes(k));
if (missing.length || extra.length) {
  if (missing.length) console.error("Mangler i en.json:\n  " + missing.join("\n  "));
  if (extra.length) console.error("Finnes bare i en.json:\n  " + extra.join("\n  "));
  process.exit(1);
}
console.log(`i18n OK (${nb.length} nøkler)`);
