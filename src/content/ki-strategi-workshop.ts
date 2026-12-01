/**
 * Definisjon av workshop-presentasjonene (.pptx) for KI-strategi.
 *
 * Slide-teksten ligger i markdown: src/content/ki-strategi-workshop/<steg-id>.md
 * (format beskrevet i src/lib/workshop-parse.ts). Presentasjonene bygges ved
 * `astro build` (src/pages/downloads/[file].pptx.ts, src/lib/workshop-pptx.ts).
 * Stegtitler og filnavn hentes fra ki-strategi-steps.ts.
 *
 * NB: Diskusjonsspørsmål og øvelser er forslag til workshop og bør
 * gjennomgås før bruk.
 */
import { steps } from "./ki-strategi-steps.ts";

/** Samlet presentasjon med alle stegene */
export const combinedDeck = {
  file: "workshop-alle-steg-veikart-ki-strategi.pptx",
  title: "Veikart for egen KI-strategi",
  subtitle: "Workshop i fem steg",
};

/** Alle filer som skal genereres: én per steg + den samlede */
export const workshopFiles = [
  ...steps.map((s, i) => ({ file: s.pptx, stepIndexes: [i], title: `Steg ${i + 1}: ${s.title}` })),
  { file: combinedDeck.file, stepIndexes: steps.map((_, i) => i), title: `${combinedDeck.title}: alle steg`, combined: true },
];
