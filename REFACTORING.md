# Refaktorering og forbedringer — KI-plattform

Dokumentasjon av alle endringer gjort i denne refaktoreringsrunden, med ID, forslag og prioritet.

---

## Audit-tabell

| ID  | Kategori         | Forslag                                                                                      | Prioritet | Status     |
|-----|------------------|----------------------------------------------------------------------------------------------|-----------|------------|
| N1  | Navigasjon / UX  | Flytt `ki-agenter` og `developer-agent-skills` inn under `/praktisk-bruk/agent-skills/`     | Høy       | ✅ Gjort   |
| N2  | Navigasjon / UX  | Legg til brødsmulesti (Breadcrumb) på alle sider                                             | Høy       | ✅ Gjort   |
| N3  | Navigasjon / UX  | Lag en hub-side for agent-skills under Praktisk bruk                                         | Høy       | ✅ Gjort   |
| N4  | Navigasjon / UX  | Fjern lenker til stubb-sider i ki-skolen (assistenter, skills, api, ki-modeller)             | Middels   | ✅ Gjort   |
| N5  | Navigasjon / UX  | Fiks HTML-feil: `nav-card--wide` som løs attributt utenfor `class=""`                       | Lav       | ✅ Gjort   |
| W1  | WCAG             | Legg til `aria-label="Hovednavigasjon"` på `<nav>` i Layout                                 | Høy       | ✅ Gjort   |
| W2  | WCAG             | Gi alle sider en unik `<title>` via Layout-prop                                              | Høy       | ✅ Gjort   |
| W3  | WCAG             | Modal-fokus: lagre `lastFocused`, flytt fokus til lukk-knapp, returner fokus ved lukking     | Høy       | ✅ Gjort   |
| W4  | WCAG             | Skip-link target `#hovedinnhold` mangler `:focus-visible`-stil                               | Middels   | ✅ Gjort   |
| W5  | WCAG             | Fargeprikker for nivå mangler `role="img"` og `aria-label`                                   | Middels   | ✅ Gjort   |
| D1  | Duplisering      | Slå sammen `ki-agenter.astro` og `developer-agent-skills.astro` via felles layout            | Høy       | ✅ Gjort   |
| D2  | Duplisering      | Slå sammen usecase- og assistent-indeksider via felles layout og JS-modul                   | Høy       | ✅ Gjort   |
| D3  | Duplisering      | Trekk ut base-URL-beregning til `src/utils/base.ts`                                          | Middels   | ✅ Gjort   |
| D4  | Duplisering      | Slett `UseCaseCard.astro` — ubrukt/ødelagt stub                                              | Lav       | ✅ Gjort   |
| C1  | Farger / badges  | Erstatt hardkodede hex-farger i `content-filter.css` med CSS custom properties               | Høy       | ✅ Gjort   |
| C2  | Farger / badges  | Definer badge-tokens i `global.css` med semantisk hue-system og dark-mode-override           | Høy       | ✅ Gjort   |
| C3  | Farger / badges  | Legg til dark-mode-tokens for alle badge-familier                                            | Middels   | ✅ Gjort   |
| M1  | Misc             | Konsolider `domainLabels`, `domainClasses`, `levelLabels` til `src/utils/labels.ts`          | Middels   | ✅ Gjort   |
| M2  | Misc             | Fjern `is:global` fra ContentFilter — bruk scoped styles i stedet                            | Lav       | ⏭ Utsatt  |
| M3  | Misc             | Flytt usecase- og assistent-sider til `/praktisk-bruk/`                                      | Middels   | ✅ Gjort   |
| A1  | Accessibility    | Tab-trap i modal-overlay (fokus sirkulerer inni modalen)                                     | Høy       | ✅ Gjort   |
| A2  | Accessibility    | Flytt `howTo`/`prompt` fra regex-parsing til frontmatter-felter i innholdsfiler              | Lav       | ⏭ Utsatt  |
| A3  | Misc             | Registrer `ki-fasilitering.mdx` i `content.config.ts`                                       | Lav       | ⏭ Utsatt  |

---

## Nye filer opprettet

| Fil                                                        | Formål                                                                 |
|------------------------------------------------------------|------------------------------------------------------------------------|
| `src/utils/base.ts`                                        | D3 — felles base-URL-beregning                                        |
| `src/utils/labels.ts`                                      | M1 — domainLabels, domainClasses, levelLabels, workAreaLabels         |
| `src/components/Breadcrumb.astro`                          | N2 — gjenbrukbar brødsmulesti med WCAG aria-label og aria-current     |
| `src/layouts/AgentSkillsLayout.astro`                      | D1 — felles layout for kontor- og utvikler-agent-skills-sider         |
| `src/layouts/ContentIndexLayout.astro`                     | D2 — felles layout for usecases- og assistent-indekssider             |
| `src/scripts/content-index-filter.js`                      | D2 — felles filter+modal JS-modul for indekssider                     |
| `src/pages/praktisk-bruk/agent-skills/index.astro`         | N3 — hub-side for agent-skills                                        |
| `src/pages/praktisk-bruk/agent-skills/kontor.astro`        | N1/D1 — erstatter ki-agenter.astro                                    |
| `src/pages/praktisk-bruk/agent-skills/utvikling.astro`     | N1/D1 — erstatter developer-agent-skills.astro                        |
| `src/pages/praktisk-bruk/usecases/index.astro`             | M3/D2 — usecases indeks, ny URL                                       |
| `src/pages/praktisk-bruk/usecases/[slug].astro`            | M3 — usecases detaljside, ny URL                                      |
| `src/pages/praktisk-bruk/assistent/index.astro`            | M3/D2 — assistent indeks, ny URL                                      |
| `src/pages/praktisk-bruk/assistent/[slug].astro`           | M3 — assistent detaljside, ny URL                                     |

---

## Filer slettet

| Fil                                          | Grunn                                                   |
|----------------------------------------------|---------------------------------------------------------|
| `src/pages/ki-agenter.astro`                 | Erstattet av `praktisk-bruk/agent-skills/kontor.astro`  |
| `src/pages/developer-agent-skills.astro`     | Erstattet av `praktisk-bruk/agent-skills/utvikling.astro` |
| `src/pages/praktisk-bruk/agent-skills.astro` | Erstattet av `praktisk-bruk/agent-skills/index.astro`   |
| `src/pages/usecases/index.astro`             | Flyttet til `praktisk-bruk/usecases/`                   |
| `src/pages/usecases/[slug].astro`            | Flyttet til `praktisk-bruk/usecases/`                   |
| `src/pages/assistent/index.astro`            | Flyttet til `praktisk-bruk/assistent/`                  |
| `src/pages/assistent/[slug].astro`           | Flyttet til `praktisk-bruk/assistent/`                  |
| `src/pages/ki-skolen/assistenter.astro`      | N4 — stubb uten innhold fjernet                         |
| `src/pages/ki-skolen/skills.astro`           | N4 — stubb uten innhold fjernet                         |
| `src/pages/ki-skolen/api.astro`              | N4 — stubb uten innhold fjernet                         |
| `src/pages/ki-skolen/ki-modeller.astro`      | N4 — stubb uten innhold fjernet                         |
| `src/components/UseCaseCard.astro`           | D4 — ubrukt/ødelagt stub                               |

---

## Filer modifisert

| Fil                                      | Endringer                                                                                      |
|------------------------------------------|-----------------------------------------------------------------------------------------------|
| `src/layouts/Layout.astro`               | W2: `title`-prop og unik page-title; W1: `aria-label` på nav; D3: bruker `base` fra utils    |
| `src/styles/global.css`                  | W4: skip-link focus-stil; C2/C3: badge-tokenar for alle kategorier + dark-mode               |
| `src/styles/content-filter.css`          | C1: alle hardkodede hex erstattet med CSS custom properties                                   |
| `src/scripts/content-filter.js`          | M1: importerer labels fra utils i stedet for lokale duplikater                                |
| `src/pages/index.astro`                  | N5: HTML-feil; lenker oppdatert til nye URL-er; D3: bruker `base` fra utils                  |
| `src/pages/praktisk-bruk/index.astro`    | N3: lenker oppdatert; Breadcrumb lagt til                                                     |
| `src/pages/ki-skolen/index.astro`        | N4: stubb-lenker fjernet, agenter-seksjon peker til nye URL-er; Breadcrumb lagt til           |
| `src/pages/ki-skolen/agenter.astro`      | Lenker oppdatert til `praktisk-bruk/agent-skills/kontor` og `.../utvikling`                  |
| `src/pages/ki-fasilitering.astro`        | Breadcrumb lagt til; `title`-prop                                                             |

---

## Ny URL-struktur

```
/                                   → forside
/praktisk-bruk/                     → hub for praktisk bruk
/praktisk-bruk/agent-skills/        → hub for agent-skills (ny)
/praktisk-bruk/agent-skills/kontor  → kontor- og lærings-skills (var /ki-agenter)
/praktisk-bruk/agent-skills/utvikling → utvikler-skills (var /developer-agent-skills)
/praktisk-bruk/usecases/            → usecase-katalog (var /usecases)
/praktisk-bruk/usecases/[slug]      → usecase-detaljside
/praktisk-bruk/assistent/           → assistent-katalog (var /assistent)
/praktisk-bruk/assistent/[slug]     → assistent-detaljside
/ki-skolen/                         → KI-skolen hub
/ki-skolen/agenter                  → teoriside om agenter (beholder)
/ki-fasilitering                    → KI-fasilitering
```

---

## Utsatte elementer og begrunnelse

### M2 — Fjerne `is:global` fra ContentFilter
`ContentFilter.astro` bruker `is:global` fordi filter-chips, badges og modal-HTML
injiseres dynamisk via JavaScript. Astros scoped styles (unike attributt-selektorer)
rekker ikke frem til DOM-noder som opprettes etter rendertid. For en ren løsning
bør `content-filter.css` lastes via `<link>` i `Layout.astro` fremfor `is:global`
inne i en komponent — men dette krever at Layout vet om ContentFilter brukes,
eller at CSS-en alltid lastes globalt. Utsatt til neste runde.

### A2 — howTo/prompt til frontmatter
`extractDescription()` i index-sidene bruker regex mot markdown-body for å finne
`## Hvordan bruker du det` og `## Fremgangsmåte`. En renere løsning er å legge
`howTo` og `prompt` som egne frontmatter-felter i alle innholdsfiler. Dette krever
redigering av alle `.md`-filer i kolleksjonene. Utsatt.

### A3 — ki-fasilitering.mdx i content.config.ts
`ki-fasilitering.mdx` importeres direkte i `ki-fasilitering.astro` og fungerer.
Registrering i `content.config.ts` gir type-safety og konsistens, men er ikke
kritisk. Utsatt.

---

## Badge-farge-system (C1/C2/C3)

Alle badge-farger er nå semantisk kodet med CSS custom properties definert i `global.css`.

| Gruppe       | Fargelogikk                                              |
|--------------|----------------------------------------------------------|
| Domener      | Distinkte hue-familier per domene (indigo, blå, cyan, stein, violet, oransje, grønn) |
| Nivå         | Trafikklysprinsipp: beginner=grønn, intermediate=gul/amber, advanced=rød |
| Teknisk      | Lilla familie — distinkt fra domenefargene               |
| Kilde (source) | Nøytral grå familie                                   |
| Arbeidsområde | Teal-familie                                            |
| Oppsett      | Blå-grå                                                 |

Alle tokens har dark-mode-varianter under `@media (prefers-color-scheme: dark)`.
