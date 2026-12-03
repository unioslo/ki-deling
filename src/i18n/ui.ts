import nb from "./nb.json";
import en from "./en.json";

export const languages = { nb: "Norsk", en: "English" } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = "nb";

/** Korte grensesnitt-tekster. Rediger nb.json / en.json; nøklene må finnes i nb.json (norsk er fallback). */
export const ui: Record<Lang, Record<string, string>> = { nb, en };

export type UiKey = keyof typeof nb;
