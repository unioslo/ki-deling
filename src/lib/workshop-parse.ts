/**
 * Leser workshop-slides fra markdown-filer i
 * src/content/ki-fasilitering-workshop/<steg-id>.md
 *
 * Format:
 *   ## Tittel                  → ny slide (punktliste, eller nummerert hvis listen er nummerert)
 *   ## Tittel {cards}          → hver "### Overskrift" + avsnitt blir et kort
 *   ## Tittel {discussion}     → punktliste med spørsmål
 *   ## Tittel {exercise}       → nummerert liste med steg
 *   ## Tittel {matrix}         → "- Tittel | Beskrivelse | HEX-farge" ×4, og
 *                                "Akser: topp | bunn | venstre | høyre"
 *   ## Tittel {worksheet}      → punktliste med feltene i arbeidsarket
 *   > Notat: tekst             → foredragsnotater for sliden
 */

export type Card = { h: string; t: string };

export type Slide =
  | { type: "bullets"; title: string; items: string[]; numbered?: boolean; notes?: string }
  | { type: "cards"; title: string; cards: Card[]; notes?: string }
  | { type: "discussion"; questions: string[]; notes?: string }
  | { type: "exercise"; title: string; steps: string[]; notes?: string }
  | {
      type: "matrix";
      title: string;
      /** Rekkefølge: øverst venstre, øverst høyre, nederst venstre, nederst høyre */
      quadrants: { t: string; d: string; fill: string }[];
      axes: { top: string; bottom: string; left: string; right: string };
      notes?: string;
    }
  | { type: "worksheet"; title: string; boxes: string[]; notes?: string };

const EXERCISE_NOTE = "Forslag til øvelse. Tilpass til gruppens størrelse og tid.";

const listItem = (l: string) => l.replace(/^\s*(?:[-*]|\d+\.)\s+/, "").trim();
const isListLine = (l: string) => /^\s*(?:[-*]|\d+\.)\s+/.test(l);

export function parseWorkshopMarkdown(md: string, source = "markdown"): Slide[] {
  const slides: Slide[] = [];
  const blocks = md.split(/^## /m).slice(1);

  for (const block of blocks) {
    const [head, ...rest] = block.split("\n");
    const m = head.match(/^(.*?)\s*(?:\{(\w+)\})?\s*$/)!;
    const title = m[1].trim();
    const kind = m[2] ?? "bullets";

    let notes: string | undefined;
    const body: string[] = [];
    for (const line of rest) {
      const n = line.match(/^>\s*Notat:\s*(.*)$/i);
      if (n) notes = n[1].trim();
      else body.push(line);
    }
    const lines = body.map((l) => l.trimEnd());
    const list = lines.filter(isListLine).map(listItem);

    switch (kind) {
      case "bullets":
        slides.push({ type: "bullets", title, items: list, numbered: lines.some((l) => /^\s*\d+\./.test(l)) || undefined, notes });
        break;
      case "discussion":
        slides.push({ type: "discussion", questions: list, notes });
        break;
      case "exercise":
        slides.push({ type: "exercise", title, steps: list, notes: notes ?? EXERCISE_NOTE });
        break;
      case "worksheet":
        slides.push({ type: "worksheet", title, boxes: list, notes });
        break;
      case "cards": {
        const cards: Card[] = [];
        for (const part of lines.join("\n").split(/^### /m).slice(1)) {
          const [h, ...t] = part.split("\n");
          cards.push({ h: h.trim(), t: t.join(" ").trim() });
        }
        slides.push({ type: "cards", title, cards, notes });
        break;
      }
      case "matrix": {
        const quadrants = list.map((item) => {
          const [t, d, fill] = item.split("|").map((x) => x.trim());
          return { t, d, fill: fill || "E5E7EB" };
        });
        const axesLine = lines.find((l) => /^Akser:/i.test(l));
        const [top, bottom, left, right] = (axesLine ?? "").replace(/^Akser:\s*/i, "").split("|").map((x) => x.trim());
        if (quadrants.length !== 4 || !axesLine) throw new Error(`${source}: matrix "${title}" trenger 4 ruter og en Akser:-linje`);
        slides.push({ type: "matrix", title, quadrants, axes: { top, bottom, left, right }, notes });
        break;
      }
      default:
        throw new Error(`${source}: ukjent slidetype {${kind}} i "${title}"`);
    }
  }
  return slides;
}

// Én markdown-fil per steg, navngitt etter steg-id (f.eks. steg-1.md)
const files = import.meta.glob("../content/ki-fasilitering-workshop/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export function getWorkshopSlides(stepId: string): Slide[] {
  const key = Object.keys(files).find((k) => k.endsWith(`/${stepId}.md`));
  if (!key) throw new Error(`Mangler workshop-fil for ${stepId}: src/content/ki-fasilitering-workshop/${stepId}.md`);
  return parseWorkshopMarkdown(files[key], key);
}
