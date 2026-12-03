import { ui, defaultLang, languages, type Lang, type UiKey } from '../i18n/ui.ts';
import { base } from './base.ts';

export function getLang(currentLocale: string | undefined): Lang {
  return currentLocale && currentLocale in languages ? (currentLocale as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Fjerner base og eventuelt språkprefiks: "/ki-deling/en/del/" -> "del/" */
export function stripLocale(pathname: string): string {
  let p = pathname.startsWith(base) ? pathname.slice(base.length) : pathname.replace(/^\//, '');
  p = p.replace(/^en(\/|$)/, '');
  return p;
}

/** Lager lokalisert URL: localizedPath('en', 'del') -> "/ki-deling/en/del" */
export function localizedPath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\//, '');
  return lang === defaultLang ? `${base}${clean}` : `${base}${lang}/${clean}`;
}

/**
 * Sider som finnes på engelsk (relativt til base, uten språkprefiks). Utledes automatisk:
 *  - faste sider: rutefilene under src/pages/[...lang]/ (uten dynamiske [slug]-ruter)
 *  - assistenter og KI-skolen: filene i en/-undermappene til innholdssamlingene
 *  - skills: ett sidebilde per skill-mappe (grensesnittet er oversatt, selve skillen er det ikke)
 */
const slugs = (files: Record<string, unknown>, re: RegExp) =>
  Object.keys(files).map((f) => f.match(re)?.[1]).filter((x): x is string => x !== undefined);
const routeFiles = import.meta.glob('../pages/**/*.astro');
const staticPages = slugs(routeFiles, /\/pages\/\[\.\.\.lang\]\/(?!.*[\[_])(.*?)(?:\/?index)?\.astro$/);
const assistantSlugs = slugs(import.meta.glob('../content/assistent/en/*.md'), /\/([^/]+)\.md$/);
const schoolSlugs = slugs(import.meta.glob('../content/ki-skolen/en/*.mdx'), /\/([^/]+)\.mdx$/);
const skillSlugs = slugs(import.meta.glob('../../skills/*/SKILL.md'), /\/skills\/([^/]+)\/SKILL\.md$/);
const translated = new Set<string>([
  ...staticPages,
  ...assistantSlugs.map((s) => `praktisk-bruk/assistent/${s}`),
  ...schoolSlugs.map((s) => `ki-skolen/${s}`),
  ...skillSlugs.map((s) => `skills/${s}`),
]);
const norm = (path: string) => path.replace(/^\/|\/$/g, '');
export function hasTranslation(path: string): boolean {
  return translated.has(norm(path));
}

/** Lenke til en side på ønsket språk; faller tilbake til norsk hvis siden ikke er oversatt ennå. */
export function pageHref(lang: Lang, path = ''): string {
  return lang === defaultLang || !hasTranslation(path) ? localizedPath(defaultLang, path) : localizedPath(lang, path);
}

/** Alle tekster under et nøkkelprefiks som vanlig objekt: useSection('en', 'skillsList') -> { tip: '…', … } (norsk er fallback). */
export function useSection(lang: Lang, prefix: string): Record<string, string> {
  const p = `${prefix}.`;
  const pick = (l: Lang) =>
    Object.fromEntries(Object.entries(ui[l]).filter(([k]) => k.startsWith(p)).map(([k, v]) => [k.slice(p.length), v]));
  return { ...pick(defaultLang), ...pick(lang) };
}
