import { languages, defaultLang, type Lang } from "../i18n/ui.ts";

/** Språkparameter for `[...lang]`-ruter: standardspråket (norsk) har ingen prefiks, de andre får /en/ osv. */
export const langParam = (lang: Lang) => (lang === defaultLang ? undefined : lang);

/** getStaticPaths for sider som finnes på alle språk. */
export const allLangPaths = () =>
  (Object.keys(languages) as Lang[]).map((lang) => ({ params: { lang: langParam(lang) } }));

/** Kombinerer språk med en liste per-språk-oppføringer: [{ lang, params, props }] -> Astro-stier. */
export function pathsFor<T extends { lang: Lang; params?: Record<string, string | undefined>; props?: any }>(entries: T[]) {
  return entries.map((e) => ({ params: { lang: langParam(e.lang), ...(e.params ?? {}) }, props: e.props ?? {} }));
}
