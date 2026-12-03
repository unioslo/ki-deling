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

/** Sider som finnes på engelsk (relativt til base, uten språkprefiks). Utvid ved nye oversettelser. */
const assistantSlugs = ['brainstorming-diskutere-ideer','brukerveiledning','forbedre-eksisterende-tekst','hjelp-med-formler-i-excel','lage-presentasjon','lage-prosjektplan','lage-utkast-til-mail','motereferater-fra-lydopptak','motereferater-fra-notater','oppsummering-av-lange-dokumenter','oversette-til-fra-engelsk','programmering','sql-graphql-sporringer','tolke-darlig-formulerte-innmeldte-saker','veiledning-med-krevende-saker'];
const skillSlugs = ['accessibility','canvas-api','deliberate-ai-use','dependency-upgrade','java-to-kotlin','klarsprak','nettskjema-api','playwright-testing','readme-review','security-review','threat-model','web-design-reviewer','workstation-security'];
const translated = new Set<string>(['', 'ki-veikart', 'del', 'ki-skolen', 'praktisk-bruk', 'praktisk-bruk/assistent', 'praktisk-bruk/agent-skills', 'praktisk-bruk/agent-skills/kontor', 'praktisk-bruk/agent-skills/utvikling', ...skillSlugs.map((s) => `skills/${s}`), ...assistantSlugs.map((s) => `praktisk-bruk/assistent/${s}`), ...['assistenter', 'agenter', 'skills', 'api', 'mcp', 'ki-modeller'].map((s) => `ki-skolen/${s}`)]);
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
