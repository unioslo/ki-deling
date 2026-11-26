#!/usr/bin/env node
/**
 * Agent Skills Open Standard (agentskills.io) + Agent Skills Discovery RFC v0.2.0
 *
 * Scans skills/<name>/ (each containing a SKILL.md), validates the skill against
 * the standard, and emits static discovery artifacts into public/:
 *
 *   public/skills/<name>/SKILL.md                 (always, raw Markdown for inspection)
 *   public/skills/<name>.tar.gz                   (multi-file skills only, flat archive:
 *                                                  SKILL.md, scripts/, references/, assets/
 *                                                  at the archive root — no wrapper dir)
 *   public/.well-known/agent-skills/index.json    (discovery index, RFC v0.2.0)
 *   public/.nojekyll                              (so GitHub Pages serves .well-known/)
 *
 * Run automatically as part of `npm run build`, before `astro build`.
 */
import { createHash } from "node:crypto";
import { execSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, relative, sep } from "node:path";
import YAML from "yaml";

const root = process.cwd();
const skillsRoot = join(root, "skills");
const outSkills = join(root, "public", "skills");
const outWellKnown = join(root, "public", ".well-known", "agent-skills");

const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/; // kebab-case
const errors = [];

function sha256Hex(file) {
  return createHash("sha256").update(readFileSync(file)).digest("hex");
}

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  return YAML.parse(m[1]);
}

// --- Collect and validate skills -------------------------------------------

const slugs = readdirSync(skillsRoot).sort();
const skills = [];

for (const slug of slugs) {
  const dir = join(skillsRoot, slug);
  if (!statSync(dir).isDirectory()) continue;
  const skillFile = join(dir, "SKILL.md");
  if (!existsSync(skillFile)) {
    errors.push(`${slug}/: missing SKILL.md`);
    continue;
  }

  // Standard validation
  if (slug.length < 1 || slug.length > 64 || !NAME_RE.test(slug)) {
    errors.push(`${slug}: folder name must be kebab-case, 1-64 chars`);
  }
  const text = readFileSync(skillFile, "utf8");
  const lines = text.split("\n");
  if (lines.length >= 500) {
    errors.push(`${slug}/SKILL.md: must be under 500 lines (is ${lines.length})`);
  }
  const fm = parseFrontmatter(text);
  if (!fm) {
    errors.push(`${slug}/SKILL.md: missing YAML frontmatter`);
    continue;
  }
  if (typeof fm.name !== "string" || fm.name.length === 0) {
    errors.push(`${slug}/SKILL.md: frontmatter must include a non-empty 'name'`);
    continue;
  }
  if (fm.name !== slug) {
    errors.push(`${slug}/SKILL.md: name '${fm.name}' must match folder name '${slug}'`);
  }
  if (
    typeof fm.description !== "string" ||
    fm.description.length < 1 ||
    fm.description.length > 1024
  ) {
    errors.push(`${slug}/SKILL.md: 'description' must be 1-1024 chars`);
  }

  // Files in this skill folder
  const extraFiles = [];
  const walk = (rel, prefix) => {
    for (const entry of readdirSync(join(dir, rel), { withFileTypes: true })) {
      if (entry.name === ".DS_Store") continue;
      const entryRel = rel ? rel + "/" + entry.name : entry.name;
      if (entry.isDirectory()) walk(entryRel, prefix + entry.name + "/");
      else if (entryRel !== "SKILL.md") extraFiles.push(prefix + entry.name);
    }
  };
  walk("", "");
  const isMultiFile = extraFiles.length > 0;

  skills.push({ slug, dir, skillFile, fm, isMultiFile });
}

if (errors.length) {
  console.error("Skill validation failed:");
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}

// --- Emit artifacts ----------------------------------------------------------

// Start from a clean slate so removed skills do not leave stale artifacts.
rmSync(outSkills, { recursive: true, force: true });
rmSync(outWellKnown, { recursive: true, force: true });
mkdirSync(outSkills, { recursive: true });
mkdirSync(outWellKnown, { recursive: true });

// GitHub Pages: without this file Jekyll processing can strip /.well-known/.
writeFileSync(join(root, "public", ".nojekyll"), "");

const index = [];

for (const { slug, dir, skillFile, fm, isMultiFile } of skills) {
  const rawDir = join(outSkills, slug);
  mkdirSync(rawDir, { recursive: true });
  cpSync(skillFile, join(rawDir, "SKILL.md"));

  if (isMultiFile) {
    // Flat archive: top-level entries of the skill folder at the archive root.
    const archive = join(outSkills, `${slug}.tar.gz`);
    const topEntries = readdirSync(dir).filter((e) => e !== ".DS_Store").sort();
    execSync(
      `tar -czf "${archive}" -C "${dir}" ${topEntries.map((e) => `"${e}"`).join(" ")}`,
      { stdio: "pipe" }
    );
    index.push({
      name: slug,
      description: fm.description,
      type: "archive",
      url: `/skills/${slug}.tar.gz`,
      digest: `sha256:${sha256Hex(archive)}`,
    });
  } else {
    index.push({
      name: slug,
      description: fm.description,
      type: "skill-md",
      url: `/skills/${slug}/SKILL.md`,
      digest: `sha256:${sha256Hex(join(rawDir, "SKILL.md"))}`,
    });
  }
  console.log(
    `Packaged: ${slug} (${isMultiFile ? "archive" : "skill-md"}${fm.license ? ", " + fm.license : ""})`
  );
}

index.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(
  join(outWellKnown, "index.json"),
  JSON.stringify(
    {
      $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
      skills: index,
    },
    null,
    2
  ) + "\n",
  "utf8"
);
console.log(`\nDiscovered ${index.length} skills -> public/.well-known/agent-skills/index.json`);
