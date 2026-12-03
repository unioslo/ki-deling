# UiOs KI-hub for deling og læring - PoC

Astro-nettsted med assistenter (prompter), agent-skills, eksterne eksempler, KI-skolen og veikart for KI-strategi. Nettstedet er helt statisk (`output: 'static'`) og publiseres til GitHub Pages under `/ki-deling`.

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
| Assistenter (prompter) | `src/content/assistent/*.md` | `/praktisk-bruk/assistent` |
| Eksterne assistenter og skills (kun beskrivelse og lenke) | `src/content/eksterne/*.md` | `/praktisk-bruk/eksterne` |
| Agent-skills | `skills/<navn>/SKILL.md` (mappenavn = `name`, kebab-case, under 500 linjer) | `/skills`, `/praktisk-bruk/agent-skills` |
| Oppsettsveiledninger til skills | `src/content/guides/<skill>.md` (samme `slug` som skillen) | Skill-siden |
| KI-skolen | `src/content/ki-skolen/*.mdx` | `/ki-skolen` |
| KI-strategi (veikart og workshop) | `src/content/ki-strategi*.mdx`, `src/content/ki-strategi-workshop/`, `ki-strategi-steps.ts` | `/ki-strategi` |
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
  pages/          Én fil = én rute
  layouts/        Felles sidemaler
  components/     Gjenbrukbare .astro-komponenter
  scripts/        Klientside-JavaScript (filtrering, kopiering)
  styles/         CSS som importeres av layout og komponenter
  utils/          Hjelpefunksjoner og etiketter
  lib/            Kode for å generere workshop-PowerPoint
public/           Filer som kopieres urørt til bygget (css, downloads)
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
- [`public/css/styles.css`](public/css/styles.css): hovedstilarket med farger, typografi, kort og mørk modus. Lastes med `<link>` i `Layout.astro`. Filer i `public/` [kopieres uendret](https://docs.astro.build/en/basics/project-structure/#public).
- [`src/styles/global.css`](src/styles/global.css) og [`src/styles/content-filter.css`](src/styles/content-filter.css): importeres i layout og bygges av Vite, se [styling i Astro](https://docs.astro.build/en/guides/styling/).
- Farger og tema er CSS-variabler øverst i `styles.css`. Endre dem der, ikke i enkeltkomponenter, så mørk modus følger med.
- Etiketter og fargeklasser for merker (domene, nivå, arbeidsområde) ligger i [`src/utils/labels.ts`](src/utils/labels.ts).

### Klientside-script
Siden sendes som statisk HTML. Interaktivitet ligger i [`src/scripts/`](src/scripts/) og lastes med [`<script>`-tagger](https://docs.astro.build/en/guides/client-side-scripts/) i layouts og komponenter.

- `content-index-filter.js`: søk, verktøy- og kategorifilter og detaljvindu. Konfigureres via `data-content-index` (JSON) på rotelementet.
- `content-filter.js`: filtrering på skill-sidene.
- `prompt-copy.js`: «Kopier prompt»-knapper.

### Base-URL
Nettstedet ligger under `/ki-deling`, satt i [`astro.config.mjs`](astro.config.mjs) (`site` og `base`, se [konfigurasjon](https://docs.astro.build/en/reference/configuration-reference/)). Bruk alltid `base` fra [`src/utils/base.ts`](src/utils/base.ts) i lenker, for eksempel ``href={`${base}ki-skolen`}``, ellers fungerer de ikke på GitHub Pages.

## Kvalitetssjekk og publisering
- `npm run check:content` ([`scripts/check-content.mjs`](scripts/check-content.mjs)) leter etter skjulte tegn, skjult HTML, kodede blokker, risikable shell-kommandoer og lenker til verter som ikke er på godkjentlisten. Den kjører i CI på alle innsendinger. Unntak legges i `scripts/content-check-allow.json` med begrunnelse og må godkjennes av en gjennomgåer.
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
