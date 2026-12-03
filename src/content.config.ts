// ---- Content collections -------------------------------------------------
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const assistent = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/assistent", generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, "") }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    level: z.string(),
    applications: z.array(z.string()),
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

// Sideinnhold (innledninger, korte tekstsider) som markdown per språk: src/content/pages/<språk>/<navn>.md
const pages = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/pages", generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, "") }),
  schema: z.object({
    title: z.string(),
    h1: z.string().optional(),
    cta: z.object({ label: z.string(), href: z.string() }).optional(),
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

// Assistenter og skills som ligger et annet sted (UiO GPT, andre git-repoer).
// Her lagres kun en beskrivelse og en lenke; selve ressursen hostes ikke her.
const eksterne = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/eksterne" }),
  schema: z.object({
    title: z.string(),
    type: z.enum(["assistent", "skill"]),
    category: z.enum(["uio-gpt", "gemini-notebook", "agenter"]),
    description: z.string(),
    url: z.string().url(),
    location: z.string(), // hvor den ligger, f.eks. "UiO GPT"
    linkLabel: z.string(), // knappetekst
    ownerName: z.string(), // eier/kontaktperson
    ownerEmail: z.string().email(),
  }),
});

export const collections = {
  assistent,
  skills,
  eksterne,
  guides,
  kiSkolen,
  pages,
};