import { getCollection, render } from "astro:content";
import { defaultLang, type Lang } from "../i18n/ui.ts";

/** Henter en markdown-side fra src/content/pages/<språk>/<navn>.md; faller tilbake til norsk hvis den mangler. */
export async function getPage(lang: Lang, name: string) {
  const all = await getCollection("pages");
  const entry = all.find((p) => p.id === `${lang}/${name}`) ?? all.find((p) => p.id === `${defaultLang}/${name}`);
  if (!entry) throw new Error(`Missing page content: ${name}`);
  const { Content } = await render(entry);
  return { data: entry.data, Content };
}
