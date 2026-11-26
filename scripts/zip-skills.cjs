const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

// Each skill lives in skills/<slug>/ with a SKILL.md plus optional
// companion files (references/, scripts/, ...). The whole folder is zipped.
const skillsRoot = path.join(__dirname, "..", "skills");
const outDir = path.join(__dirname, "..", "public", "skills-downloads");
const topStage = path.join(__dirname, "..", ".tmp-zip-stage");

if (!fs.existsSync(skillsRoot)) {
  console.error("Skills root not found:", skillsRoot);
  process.exit(1);
}
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const slugs = fs
  .readdirSync(skillsRoot)
  .filter((name) => {
    const dir = path.join(skillsRoot, name);
    return fs.statSync(dir).isDirectory() && fs.existsSync(path.join(dir, "SKILL.md"));
  })
  .sort();

const activeZips = new Set(slugs.map((slug) => `${slug}.zip`));

// Remove downloads for skills that no longer exist.
for (const file of fs.readdirSync(outDir)) {
  if (file.endsWith(".zip") && !activeZips.has(file)) {
    fs.rmSync(path.join(outDir, file));
    console.log(`Removed stale zip: ${file}`);
  }
}

// Minimal front matter parser (top-level scalars, arrays, one-level objects).
function parseFrontmatter(mdPath) {
  const content = fs.readFileSync(mdPath, "utf8");
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) return null;
  const meta = {};
  let pending = null;
  fmMatch[1].split(/\r?\n/).forEach((line) => {
    if (/^\s/.test(line)) {
      const arr = line.match(/^\s+-\s+(.*)$/);
      if (arr && pending) {
        if (!Array.isArray(meta[pending])) meta[pending] = [];
        meta[pending].push(arr[1].trim().replace(/^"|"$/g, ""));
        return;
      }
      const obj = line.match(/^\s+([^:\s]+):\s*(.*)$/);
      if (obj && pending) {
        if (!meta[pending] || Array.isArray(meta[pending])) meta[pending] = {};
        meta[pending][obj[1].trim()] = obj[2].trim().replace(/^"|"$/g, "");
      }
      return;
    }
    const top = line.match(/^(\w+):\s*(.*)$/);
    if (top) {
      pending = top[1];
      const val = top[2].trim();
      if (val === "") meta[pending] = null;
      else if (val === "[]") meta[pending] = [];
      else if (val === "true") meta[pending] = true;
      else if (val === "false") meta[pending] = false;
      else { meta[pending] = val.replace(/^"|"$/g, ""); pending = null; }
    }
  });
  for (const key of Object.keys(meta)) if (meta[key] === null) meta[key] = [];
  return meta;
}

let count = 0;
for (const slug of slugs) {
  const skillDir = path.join(skillsRoot, slug);
  const zipPath = path.join(outDir, `${slug}.zip`);

  // Stage: copy the entire skill folder
  const stage = path.join(topStage, slug);
  if (fs.existsSync(stage)) fs.rmSync(stage, { recursive: true });
  fs.mkdirSync(stage, { recursive: true });
  copyDir(skillDir, stage);

  // Generate metadata.json from SKILL.md front matter
  const meta = parseFrontmatter(path.join(stage, "SKILL.md"));
  if (meta) {
    fs.writeFileSync(path.join(stage, "metadata.json"), JSON.stringify(meta, null, 2), "utf8");
  }

  // Zip the folder itself so the archive contains <slug>/ at its root.
  // Unzipping into an agent skills folder therefore installs the skill as-is.
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  try {
    execSync(`cd "${topStage}" && zip -r -X "${zipPath}" "${slug}"`, { stdio: "ignore" });
    count++;
    console.log(`Zipped: ${slug}.zip`);
  } catch (e) {
    console.error(`Failed to zip ${slug}:`, e.message);
  }

  fs.rmSync(stage, { recursive: true, force: true });
}

// Clean up stage dir
if (fs.existsSync(topStage)) fs.rmSync(topStage, { recursive: true, force: true });

console.log(`\nTotal zips created: ${count}`);

function copyDir(src, dest) {
  fs.readdirSync(src, { withFileTypes: true }).forEach((entry) => {
    if (entry.name === ".DS_Store") return;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true });
      copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}
