// ---- Content collections -------------------------------------------------
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const usecases = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/usecases" }),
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

const assistent = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/assistent" }),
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

const skills = defineCollection({
  loader: glob({ pattern: "**/SKILL.md", base: "./skills" }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    slug: z.string(),
    description: z.string(),
    domain: z.string(),
    level: z.enum(["beginner", "intermediate", "advanced"]),
    technical: z.boolean(),
    purpose: z.enum(["create", "review", "plan", "learn"]),
    source: z.enum(["nav", "uio", "other"]),
    workArea: z.array(z.enum(["development", "office", "learning", "automation"])).min(1),
    tags: z.array(z.string()),
    license: z.string().optional(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/guides" }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).optional(),
  }),
});

const kiSkolen = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/ki-skolen" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    icon: z.string(),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  usecases,
  assistent,
  skills,
  guides,
  kiSkolen,
};