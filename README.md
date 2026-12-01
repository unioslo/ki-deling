# UiOs KI-hub for deling og læring

Astro-nettsted med assistenter (prompter), agent-skills, KI-skolen og veikart for KI-strategi.

```sh
npm install
npm run dev            # utviklingsserver
npm run build          # bygger skills-indeks, zip-filer og nettstedet
npm run check:content  # sjekker innsendt innhold (kjøres også i CI)
```

## Hvor ligger innholdet

| Innhold | Sted |
| --- | --- |
| Assistenter (prompter) | `src/content/assistent/*.md` |
| Agent-skills | `skills/<navn>/SKILL.md` (mappenavn = `name`, kebab-case, under 500 linjer) |
| Oppsettsveiledninger til skills | `src/content/guides/<skill>.md` (samme `slug` som skillen) |
| KI-skolen | `src/content/ki-skolen/*.mdx` |
| KI-strategi (veikart og workshop) | `src/content/ki-strategi*.mdx`, `src/content/ki-strategi-workshop/` |

Fargekoder og etiketter for filtre ligger i `src/utils/labels.ts` og `src/styles/`.
Siden publiseres til GitHub Pages under `/ki-deling` via `.github/workflows/build.yml`.
