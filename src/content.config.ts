import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const usecases = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/usecases",
  }),

  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    level: z.string(),

    applications: z.array(z.string()),

    roles: z.array(z.string()),

    dataLevel: z.array(z.string()),

    tags: z.array(z.string()),
  }),
});

const agents = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/agents",
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    niva: z.string(),
    risikoNiva: z.number(),
    teknisk: z.string(),
    verktoy: z.string(),
  }),
});

const skills = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/skills",
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    domain: z.string(),
    tags: z.array(z.string()),
  }),
});

export const collections = {
  usecases,
  agents,
  skills,
};