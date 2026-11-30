/**
 * Bygger workshop-presentasjoner (.pptx) fra data i
 * src/content/ki-fasilitering-workshop/*.md. Her ligger bare design og layout.
 */
import pptxgen from "pptxgenjs";
import { steps } from "../content/ki-fasilitering-steps.ts";
import { combinedDeck } from "../content/ki-fasilitering-workshop.ts";
import { getWorkshopSlides, type Slide } from "./workshop-parse.ts";

const C = {
  blue: "1E3A8A",
  accent: "2563EB",
  ink: "16161D",
  soft: "3D3D47",
  muted: "6B6B78",
  line: "A3A3B8",
  bg: "FAFAFC",
  white: "FFFFFF",
  tint: "EFF6FF",
  tintLine: "BFDBFE",
};
const FONT = "Calibri";
const W = 13.33;

type Pptx = InstanceType<typeof pptxgen>;

const masterName = (stepIdx: number) => `CONTENT-${stepIdx + 1}`;

function createDeck(title: string): Pptx {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.title = title;
  pptx.author = "UiOs plattform for deling og kompetanse";
  steps.forEach((st, idx) => {
    pptx.defineSlideMaster({
      title: masterName(idx),
      background: { color: C.bg },
      objects: [
        { rect: { x: 0, y: 0, w: W, h: 0.18, fill: { color: C.blue } } },
        {
          text: {
            text: `Veikart for egen KI-strategi · Steg ${idx + 1}: ${st.title}`,
            options: { x: 0.6, y: 7.0, w: 9, h: 0.3, fontSize: 11, color: C.muted, fontFace: FONT },
          },
        },
      ],
      slideNumber: { x: 12.2, y: 7.0, w: 0.6, h: 0.3, fontSize: 11, color: C.muted, fontFace: FONT },
    });
  });
  pptx.defineSlideMaster({ title: "TITLE", background: { color: C.blue } });
  return pptx;
}

function heading(slide: any, text: string, kicker?: string) {
  if (kicker) {
    slide.addText(kicker.toUpperCase(), {
      x: 0.6, y: 0.45, w: 12, h: 0.35, fontSize: 13, bold: true, color: C.accent, fontFace: FONT, charSpacing: 2,
    });
  }
  slide.addText(text, {
    x: 0.6, y: 0.8, w: 12.1, h: 0.9, fontSize: 32, bold: true, color: C.ink, fontFace: FONT, valign: "top",
  });
}

function titleSlide(pptx: Pptx, i: number) {
  const s = pptx.addSlide({ masterName: "TITLE" });
  s.addText(`STEG ${i + 1} AV ${steps.length}`, {
    x: 0.8, y: 1.6, w: 11.5, h: 0.5, fontSize: 18, bold: true, color: "BFDBFE", fontFace: FONT, charSpacing: 3,
  });
  s.addText(steps[i].title, { x: 0.8, y: 2.2, w: 11.5, h: 1.3, fontSize: 54, bold: true, color: C.white, fontFace: FONT });
  s.addText(steps[i].subtitle, { x: 0.8, y: 3.6, w: 11.5, h: 0.8, fontSize: 26, color: C.white, fontFace: FONT });
  s.addText("Veikart for egen KI-strategi · UiOs plattform for deling og kompetanse", {
    x: 0.8, y: 6.6, w: 11.5, h: 0.4, fontSize: 14, color: "BFDBFE", fontFace: FONT,
  });
}

function overviewSlides(pptx: Pptx) {
  const t = pptx.addSlide({ masterName: "TITLE" });
  t.addText(combinedDeck.title, { x: 0.8, y: 2.2, w: 11.5, h: 1.3, fontSize: 54, bold: true, color: C.white, fontFace: FONT });
  t.addText(combinedDeck.subtitle, { x: 0.8, y: 3.6, w: 11.5, h: 0.8, fontSize: 28, color: C.white, fontFace: FONT });
  t.addText("UiOs plattform for deling og kompetanse", {
    x: 0.8, y: 6.6, w: 11.5, h: 0.4, fontSize: 14, color: "BFDBFE", fontFace: FONT,
  });

  const o = pptx.addSlide({ masterName: masterName(0) });
  heading(o, "De fem stegene", "Oversikt");
  steps.forEach((st, idx) => {
    const y = 1.9 + idx * 0.98;
    o.addShape(pptx.ShapeType.ellipse, { x: 0.8, y, w: 0.7, h: 0.7, fill: { color: C.blue }, line: { color: C.blue } });
    o.addText(String(idx + 1), { x: 0.8, y, w: 0.7, h: 0.7, fontSize: 22, bold: true, color: C.white, fontFace: FONT, align: "center", valign: "middle" });
    o.addText(
      [
        { text: st.title, options: { bold: true, fontSize: 22, color: C.ink, breakLine: true } },
        { text: st.summary, options: { fontSize: 15, color: C.muted } },
      ],
      { x: 1.8, y: y - 0.05, w: 10.5, h: 0.85, fontFace: FONT, valign: "middle" },
    );
  });
}

function renderSlide(pptx: Pptx, stepIdx: number, slide: Slide) {
  const s = pptx.addSlide({ masterName: masterName(stepIdx) });
  const kicker = `Steg ${stepIdx + 1}`;

  switch (slide.type) {
    case "bullets": {
      heading(s, slide.title, kicker);
      s.addText(
        slide.items.map((t) => ({
          text: t,
          options: { bullet: slide.numbered ? { type: "number" as const } : true, breakLine: true, paraSpaceAfter: 14 },
        })),
        { x: 0.8, y: 1.9, w: 11.7, h: 4.8, fontSize: 24, color: C.soft, fontFace: FONT, valign: "top" },
      );
      break;
    }
    case "cards": {
      heading(s, slide.title, kicker);
      const n = slide.cards.length;
      const columns = n <= 3 ? n : n === 4 ? 2 : 3;
      const rows = Math.ceil(n / columns);
      const gap = 0.3;
      const cw = (12.1 - gap * (columns - 1)) / columns;
      const ch = (4.8 - gap * (rows - 1)) / rows;
      slide.cards.forEach((c, idx) => {
        const x = 0.6 + (idx % columns) * (cw + gap);
        const y = 1.9 + Math.floor(idx / columns) * (ch + gap);
        s.addShape(pptx.ShapeType.roundRect, {
          x, y, w: cw, h: ch, rectRadius: 0.12, fill: { color: C.white }, line: { color: C.line, width: 1.25 },
        });
        s.addText(c.h, { x: x + 0.2, y: y + 0.15, w: cw - 0.4, h: 0.6, fontSize: 20, bold: true, color: C.blue, fontFace: FONT, valign: "top" });
        s.addText(c.t, {
          x: x + 0.2, y: y + 0.8, w: cw - 0.4, h: ch - 0.95, fontSize: rows > 1 ? 15 : 17, color: C.soft, fontFace: FONT, valign: "top",
        });
      });
      break;
    }
    case "discussion": {
      heading(s, "Til diskusjon", "Workshop");
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.6, y: 1.9, w: 12.1, h: 4.8, rectRadius: 0.12, fill: { color: C.tint }, line: { color: C.tintLine, width: 1 },
      });
      s.addText(
        slide.questions.map((q) => ({ text: q, options: { bullet: true, breakLine: true, paraSpaceAfter: 14 } })),
        { x: 0.9, y: 2.1, w: 11.5, h: 4.4, fontSize: 22, color: C.ink, fontFace: FONT, valign: "top" },
      );
      s.addNotes(slide.notes ?? "Sett av tid til diskusjon i smågrupper, og la gruppene dele hovedpunktene i plenum.");
      return;
    }
    case "exercise": {
      heading(s, slide.title, "Øvelse");
      s.addText(
        slide.steps.map((t) => ({ text: t, options: { bullet: { type: "number" as const }, breakLine: true, paraSpaceAfter: 14 } })),
        { x: 0.8, y: 1.9, w: 11.7, h: 4.8, fontSize: 24, color: C.soft, fontFace: FONT, valign: "top" },
      );
      break;
    }
    case "matrix": {
      heading(s, slide.title, "Øvelse");
      const x0 = 1.6, y0 = 1.9, w = 5.2, h = 2.2;
      const pos = [
        [x0, y0], [x0 + w, y0],
        [x0, y0 + h], [x0 + w, y0 + h],
      ];
      slide.quadrants.forEach((q, idx) => {
        const [x, y] = pos[idx];
        s.addShape(pptx.ShapeType.rect, { x, y, w, h, fill: { color: q.fill }, line: { color: C.line, width: 1 } });
        s.addText(q.t, { x: x + 0.2, y: y + 0.15, w: w - 0.4, h: 0.5, fontSize: 20, bold: true, color: C.ink, fontFace: FONT });
        s.addText(q.d, { x: x + 0.2, y: y + 0.7, w: w - 0.4, h: 0.6, fontSize: 15, color: C.soft, fontFace: FONT });
      });
      const ax = { fontSize: 13, color: C.muted, fontFace: FONT };
      s.addText(slide.axes.top, { x: 0.2, y: y0 + 0.2, w: 1.35, h: 0.5, align: "right", ...ax });
      s.addText(slide.axes.bottom, { x: 0.2, y: y0 + h + 1.6, w: 1.35, h: 0.5, align: "right", ...ax });
      s.addText(slide.axes.left, { x: x0, y: y0 + 2 * h + 0.05, w, h: 0.35, ...ax });
      s.addText(slide.axes.right, { x: x0 + w, y: y0 + 2 * h + 0.05, w, h: 0.35, align: "right", ...ax });
      break;
    }
    case "worksheet": {
      heading(s, slide.title, "Øvelse");
      const cw = 3.9, ch = 2.3, gap = 0.2;
      slide.boxes.forEach((b, idx) => {
        const x = 0.6 + (idx % 3) * (cw + gap);
        const y = 1.9 + Math.floor(idx / 3) * (ch + gap);
        s.addShape(pptx.ShapeType.rect, { x, y, w: cw, h: ch, fill: { color: C.white }, line: { color: C.line, width: 1.25 } });
        s.addText(b, { x: x + 0.15, y: y + 0.1, w: cw - 0.3, h: 0.45, fontSize: 16, bold: true, color: C.blue, fontFace: FONT });
      });
      break;
    }
  }
  if ("notes" in slide && slide.notes) s.addNotes(slide.notes);
}

function closingSlide(pptx: Pptx, i: number) {
  const s = pptx.addSlide({ masterName: masterName(i) });
  heading(s, "Oppsummering", "Veien videre");
  const next = steps[i + 1];
  s.addText(
    [
      { text: "Hva tar vi med oss fra dette steget?", options: { bold: true, breakLine: true, paraSpaceAfter: 10 } },
      { text: "Hvem har ansvar for å følge opp, og når?", options: { bold: true, breakLine: true, paraSpaceAfter: 24 } },
      next
        ? { text: `Neste steg: ${next.title} – ${next.subtitle}`, options: { color: C.accent, bold: true } }
        : { text: "Du har nå gått gjennom alle fem stegene i veikartet.", options: { color: C.accent, bold: true } },
    ],
    { x: 0.8, y: 2.0, w: 11.7, h: 4, fontSize: 26, color: C.ink, fontFace: FONT, valign: "top" },
  );
}

/** Bygger en presentasjon av gitte steg og returnerer .pptx som Buffer */
export async function buildWorkshopPptx(opts: { title: string; stepIndexes: number[]; combined?: boolean }): Promise<Buffer> {
  const pptx = createDeck(opts.title);
  if (opts.combined) overviewSlides(pptx);
  for (const i of opts.stepIndexes) {
    titleSlide(pptx, i);
    for (const slide of getWorkshopSlides(steps[i].id)) renderSlide(pptx, i, slide);
    closingSlide(pptx, i);
  }
  return (await pptx.write({ outputType: "nodebuffer" })) as Buffer;
}
