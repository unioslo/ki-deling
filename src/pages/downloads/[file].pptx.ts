import type { APIRoute, GetStaticPaths } from "astro";
import { workshopFiles } from "../../content/ki-fasilitering-workshop.ts";
import { buildWorkshopPptx } from "../../lib/workshop-pptx.ts";

// Genererer workshop-presentasjonene (.pptx) ved bygging, fra
// src/content/ki-fasilitering-workshop.ts.
export const getStaticPaths = (() =>
  workshopFiles.map((f) => ({
    params: { file: f.file.replace(/\.pptx$/, "") },
    props: f,
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { title, stepIndexes, combined } = props as (typeof workshopFiles)[number];
  const buf = await buildWorkshopPptx({ title, stepIndexes, combined });
  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    },
  });
};
