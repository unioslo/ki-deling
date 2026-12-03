import { getCollection } from "astro:content";
import type { Lang } from "../i18n/ui.ts";

/** Leksjoner i KI-skolen for et språk. Engelske filer ligger i src/content/ki-skolen/en/ og har samme slug som de norske. */
export async function getLessons(lang: Lang, opts: { includeDrafts?: boolean } = {}) {
  const all = await getCollection("kiSkolen", ({ data }) => opts.includeDrafts || !data.draft);
  return all
    .filter((l) => l.id.startsWith("en/") === (lang === "en"))
    .map((l) => ({ slug: l.id.replace(/^en\//, ""), entry: l }))
    .sort((a, b) => a.entry.data.order - b.entry.data.order);
}
