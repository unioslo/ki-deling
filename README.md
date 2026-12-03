# UiOs KI-hub for deling og læring - PoC


Astro-nettsted med assistenter (prompter), agent-skills, eksterne eksempler, KI-skolen og KI-veikart. Nettstedet er helt statisk (`output: 'static'`) og publiseres til GitHub Pages under `/ki-deling`.

```sh
npm install
npm run dev            # utviklingsserver
npm run build          # bygger skills-indeks, zip-filer og nettstedet
npm run check:content  # sjekker innsendt innhold (kjøres også i CI)
```

## Hvor oppdaterer jeg innhold?

Alt innhold ligger som Markdown/MDX-filer og leses inn som [content collections](https://docs.astro.build/en/guides/content-collections/). Frontmatter valideres mot skjemaene i [`src/content.config.ts`](src/content.config.ts). Feil felt eller manglende felt gir byggefeil.

| Innhold | Sted | Vises på |
| --- | --- | --- |
| Assistenter (prompter) | `src/content/assistent/*.md` (engelsk: `en/*.md`) | `/praktisk-bruk/assistent` |
| Eksterne assistenter og skills (kun beskrivelse og lenke) | `src/content/eksterne/*.md` | `/praktisk-bruk/eksterne` |
| Agent-skills | `skills/<navn>/SKILL.md` (mappenavn = `name`, kebab-case, under 500 linjer) | `/skills`, `/praktisk-bruk/agent-skills` |
| Oppsettsveiledninger til skills | `src/content/guides/<skill>.md` (samme `slug` som skillen) | Skill-siden |
| KI-skolen | `src/content/ki-skolen/*.mdx` (engelsk: `en/*.mdx`) | `/ki-skolen` |
| KI-veikart (veikart og workshop) | `src/content/ki-veikart/{index,intro}.mdx` (engelsk: `en/`), `src/content/ki-veikart-workshop/`, `ki-veikart-steps.ts` | `/ki-veikart` |
| Innledninger og korte tekstsider (forside, Del) | `src/content/pages/<språk>/<navn>.md` | `/`, `/del` |
| Knapper, etiketter og andre grensesnitt-tekster | `src/i18n/nb.json` og `en.json` | Hele nettstedet |
| Nedlastbare filer | `public/downloads/` | Direkte lenke |

### Legge til en assistent
Kopier en eksisterende fil i `src/content/assistent/` og endre den. Frontmatter: `title`, `slug`, `category`, `level`, `applications` (verktøy) og `tags`. Selve prompten og veiledningen skrives i Markdown under frontmatter.

- Verktøynavn i `applications` blir filterchips. Bruk de samme navnene som i eksisterende filer (`Gemini Chat`, `Copilot Chat`, `UiO GPT`, `Gemini Notebook`).
- `Alle` betyr at oppgaven passer for alle verktøy. Den vises under alle verktøyfiltre og får ingen egen chip.

### Legge til et eksternt eksempel
Lag en ny `.md`-fil i `src/content/eksterne/`. Her lagres bare en beskrivelse og en lenke, selve ressursen hostes et annet sted. Feltene er `title`, `type` (`assistent` eller `skill`), `category` (`uio-gpt`, `gemini-notebook` eller `agenter`), `description`, `url`, `location`, `linkLabel`, `ownerName` og `ownerEmail`. Brødteksten brukes som veiledning.

### Legge til en skill
Opprett `skills/<navn>/SKILL.md`. Frontmatter følger skjemaet `skills` i `content.config.ts` (blant annet `name`, `domain`, `level`, `purpose`, `source`, `workArea`). Ekstra filer legges i undermapper som `references/` eller `scripts/`. Ved bygging lager [`scripts/build-skills-index.mjs`](scripts/build-skills-index.mjs) en indeks (`/.well-known/agent-skills/index.json`) og [`scripts/zip-skills.cjs`](scripts/zip-skills.cjs) pakker hver skill som zip.

## Hvordan nettstedet er bygget opp

```
src/
  content/        Markdown/MDX-innhold (se tabellen over)
  content.config.ts  Skjemaer for content collections
  pages/          Én fil = én rute (språkversjoner via pages/[...lang]/)
  i18n/           Grensesnitt-tekster per språk (nb.json, en.json) og oppslag (ui.ts)
  layouts/        Felles sidemaler
  components/     Gjenbrukbare .astro-komponenter
  scripts/        Klientside-JavaScript (filtrering, kopiering)
  styles/         CSS som importeres av layout og komponenter
  utils/          Hjelpefunksjoner og etiketter
  lib/            Kode for å generere workshop-PowerPoint
public/           Filer som kopieres urørt til bygget (uio-app, downloads)
scripts/          Node-skript som kjøres ved bygg og i CI
skills/           Agent-skills (innhold, ikke kode)
```

### Sider og ruting
Hver fil i [`src/pages/`](src/pages/) blir en rute ([file-based routing](https://docs.astro.build/en/guides/routing/)). Filer med hakeparenteser som `[slug].astro` er [dynamiske ruter](https://docs.astro.build/en/guides/routing/#dynamic-routes) som lager én side per oppføring i en collection. Sidene henter innhold med [`getCollection()`](https://docs.astro.build/en/reference/modules/astro-content/#getcollection). Filen `src/pages/downloads/[file].pptx.ts` er en [endpoint](https://docs.astro.build/en/guides/endpoints/) som genererer PowerPoint-filer ved bygging.

### Layouts
[Layouts](https://docs.astro.build/en/basics/layouts/) er sidemaler som pakker inn sideinnholdet via `<slot />`.

- [`Layout.astro`](src/layouts/Layout.astro): hovedmalen med `<head>`, topp-navigasjon og bunntekst. **Nye menypunkter legges til her.**
- [`ContentIndexLayout.astro`](src/layouts/ContentIndexLayout.astro): oversikt med søk, filterchips, kort og detaljvindu. Brukes av assistentsiden.
- [`AgentSkillsLayout.astro`](src/layouts/AgentSkillsLayout.astro): oversikt over skills, brukt av kontor- og utviklingssidene.

### Komponenter
[Komponenter](https://docs.astro.build/en/basics/astro-components/) i [`src/components/`](src/components/) er små gjenbrukbare biter, som `Callout`, `Accordion`, `Breadcrumb`, `Icon` (inline SVG-ikoner) og `ExternalCards` (kort for eksterne eksempler). MDX-filer i KI-skolen kan importere dem direkte, se [MDX i Astro](https://docs.astro.build/en/guides/integrations-guide/mdx/).

### Stil
- [`src/styles/site.css`](src/styles/site.css): hovedstilarket med farger, typografi, kort og mørk modus. Importeres i `Layout.astro` og bygges av Vite.
- [`src/styles/global.css`](src/styles/global.css) og [`src/styles/content-filter.css`](src/styles/content-filter.css): importeres i layout og bygges av Vite, se [styling i Astro](https://docs.astro.build/en/guides/styling/).
- [`public/uio-app/`](public/uio-app/): UiOs grafiske profil for applikasjoner (kopi av [unioslo/uio-app-profil](https://github.com/unioslo/uio-app-profil)). Se «UiOs app-profil» under.
- Farger og tema er CSS-variabler øverst i `site.css`. Endre dem der, ikke i enkeltkomponenter, så mørk modus følger med.
- Etiketter og fargeklasser for merker (domene, nivå, arbeidsområde) ligger i [`src/utils/labels.ts`](src/utils/labels.ts). Assistent-kategorier har en språknøytral nøkkel (`categoryKey`) som brukes i `data-cat` og fargereglene, så en ny kategori trenger én CSS-regel, ikke én per språk.

### UiOs app-profil
Header, footer og språkmeny bruker malsettet [uio-app-profil](https://github.com/unioslo/uio-app-profil). Slik er det tatt i bruk:

- **Filer:** malen ligger i [`public/uio-app/`](public/uio-app/) (`style/`, `script/`, `images/`). Den ligger i `public/` fordi CSS-en bruker relative `../images/`-stier, og kopieres urørt til bygget.
- **Innlasting:** [`Layout.astro`](src/layouts/Layout.astro) lenker til `uio-app-global.css`, `uio-app-header.css`, `uio-app-footer.css` og `uio-app-main.css`, i den rekkefølgen, og laster `uio-app-header.js`. Nettstedets egen CSS (`site.css`, `global.css`) importeres via Vite og kommer etter malens, så den kan overstyre.
- **Hva som er vårt:** bare [`uio-app-main.css`](public/uio-app/style/uio-app-main.css). Alle tilpasninger går dit eller i `src/styles/`. Ikke rediger `global`, `header` og `footer`, slik at malen kan oppdateres ved å bytte filene (hent nye fra GitHub-repoet).
- **Markup:** header og footer i `Layout.astro` følger malens HTML-struktur (`#app-header`, `#header-menu`, `#app-footer` og så videre). Hovedinnholdet ligger i `#hovedinnhold`.
- **Tilpasninger i `uio-app-main.css`:** innholdsbredde 1180 px, hvit header med appnavn, avsnittsmarg satt til 0, og et eget bånd (`.poc-notice`) for prosjektvarselet over footeren, slik at footeren beholder malens utseende.
- **Navigasjonen:** nettstedets meny (`.site-nav`) ligger inne i malens `#header-menu`, ved siden av malens språkmeny. Menyens skriftstørrelse settes i `site.css` (`.site-nav a`), og må være lik språkknappens (1,6 rem, arvet fra `#app-header-core`).
- **Språkmenyen:** valgene er vanlige lenker (ikke malens knapper), slik at språkbytte også bytter side. Finnes siden ikke på det andre språket, vises valget som utilgjengelig (`.is-unavailable`). `uio-app-header.js` styrer menyene og den responsive headeren.
- **Logoer:** `images/` har logoer for både norsk og engelsk (`uio-logo-*-no-neg.svg` og `-en-neg.svg`), valgt av CSS ut fra `lang`-attributtet på `<html>`, som `Layout.astro` setter.

### Klientside-script
Siden sendes som statisk HTML. Interaktivitet ligger i [`src/scripts/`](src/scripts/) og lastes med [`<script>`-tagger](https://docs.astro.build/en/guides/client-side-scripts/) i layouts og komponenter.

- `content-index-filter.js`: søk, verktøy- og kategorifilter og detaljvindu. Konfigureres via `data-content-index` (JSON) på rotelementet.
- `content-filter.js`: filtrering på skill-sidene.
- `prompt-copy.js`: «Kopier prompt»-knapper.

### Base-URL
Nettstedet ligger under `/ki-deling`, satt i [`astro.config.mjs`](astro.config.mjs) (`site` og `base`, se [konfigurasjon](https://docs.astro.build/en/reference/configuration-reference/)). Interne lenker må ta med `base`, ellers fungerer de ikke på GitHub Pages. Bruk `localizedPath`/`pageHref` (se «Språk og oversettelser»), eller `base` fra [`src/utils/base.ts`](src/utils/base.ts) for språkløse ressurser som filer.

## Språk og oversettelser
Norsk (`nb`) er standardspråk og ligger på `/`. Engelsk (`en`) ligger på `/en/`. Valget er satt i `astro.config.mjs` (`i18n`), og språkmenyen i topplinjen bytter mellom dem.

**Rutene.** Alle sider som finnes på begge språk ligger i [`src/pages/[...lang]/`](src/pages/[...lang]/). Hver rutefil er bare en tynn omslag rundt en delt komponent, og `getStaticPaths` (se [`src/utils/routes.ts`](src/utils/routes.ts)) lager en norsk og en engelsk versjon. Lenker bygges med `pageHref(lang, "sti")` og `localizedPath(lang, "sti")` fra [`src/utils/i18n.ts`](src/utils/i18n.ts); de legger på `base` og språkprefiks.

**Hvor tekstene ligger.**
- Korte tekster (knapper, etiketter, overskrifter): [`src/i18n/nb.json`](src/i18n/nb.json) og [`en.json`](src/i18n/en.json), flate nøkler som `skillsList.tip`. Bruk `useTranslations(lang)` for én tekst og `useSection(lang, "prefiks")` for alle under et prefiks. Mangler en nøkkel på engelsk, brukes norsk.
- Lengre tekst (innledninger, Del-siden): markdown i `src/content/pages/<språk>/`, hentes med `getPage(lang, "navn")`.
- Innholdssamlinger: engelsk versjon ligger i en `en/`-undermappe ved siden av den norske (assistenter, KI-skolen, KI-veikart). Samme filnavn og `slug` som den norske.
- Skills er ikke oversatt (SKILL.md er publisert innhold). Bare grensesnittet rundt dem er oversatt. Tittel og beskrivelse på engelsk og språkmerket (NO/EN) per skill ligger i [`src/content/skills-meta.ts`](src/content/skills-meta.ts).

**Legge til en oversettelse.** Gjelder det en side med innhold (assistent, KI-skolen, KI-veikart), opprett den engelske filen i `en/`-mappen ved siden av den norske. Gjelder det knapper og etiketter, legg samme nøkkel til i både `src/i18n/nb.json` og `src/i18n/en.json`. Hvilke sider som finnes på engelsk utledes automatisk av [`i18n.ts`](src/utils/i18n.ts) (fra rutefilene og `en/`-mappene), så språkmenyen og lenkene følger med uten ekstra registrering. Sider uten engelsk versjon lenker til norsk, og «English» er deaktivert i språkmenyen.

**Sjekk.** `npm run check:i18n` feiler hvis `nb.json` og `en.json` ikke har samme nøkler.

## Kvalitetssjekk og publisering
- `npm run check:content` ([`scripts/check-content.mjs`](scripts/check-content.mjs)) leter etter skjulte tegn, skjult HTML, kodede blokker, risikable shell-kommandoer og lenker til verter som ikke er på godkjentlisten. Den kjører i CI på alle innsendinger. Unntak legges i `scripts/content-check-allow.json` med begrunnelse og må godkjennes av en gjennomgåer.
- `npm run check:i18n` sjekker at oversettelsesnøklene stemmer, og `npm run check:types` (`astro check`) sjekker typer. Begge kjører i CI.
- [`.github/workflows/build.yml`](.github/workflows/build.yml) bygger og [publiserer til GitHub Pages](https://docs.astro.build/en/guides/deploy/github/).

## Nyttige Astro-lenker
- [Prosjektstruktur](https://docs.astro.build/en/basics/project-structure/)
- [Astro-komponenter](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Routing](https://docs.astro.build/en/guides/routing/)
- [Layouts](https://docs.astro.build/en/basics/layouts/)
- [Styling](https://docs.astro.build/en/guides/styling/)
- [Klientside-script](https://docs.astro.build/en/guides/client-side-scripts/)
- [MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/)
