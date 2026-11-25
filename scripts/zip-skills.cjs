const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const skillsDir = path.join(__dirname, "..", "src", "content", "skills");
const assetsDir = path.join(__dirname, "..", "skills-assets");   // optional companion files
const outDir = path.join(__dirname, "..", "public", "skills-downloads");

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(skillsDir).filter(f => f.endsWith(".md"));

let count = 0;
for (const file of files) {
  const slug = file.replace(/\.md$/, "");
  const mdPath = path.join(skillsDir, file);
  const zipPath = path.join(outDir, `${slug}.zip`);
  const assetPath = path.join(assetsDir, slug);

  // Staging directory for this zip
  const stage = path.join(__dirname, "..", ".tmp-zip-stage", slug);
  if (fs.existsSync(stage)) fs.rmSync(stage, { recursive: true });
  fs.mkdirSync(stage, { recursive: true });

  // Copy the markdown file into the stage as SKILL.md (matches original convention)
  fs.copyFileSync(mdPath, path.join(stage, "SKILL.md"));

  // Parse front matter to create metadata.json
  const content = fs.readFileSync(mdPath, "utf8");
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fmMatch) {
    const meta = {};
    let arrKey = null;
    fmMatch[1].split(/\r?\n/).forEach(line => {
      const m = line.match(/^(\w+):\s*(.*)$/);
      if (m) {
        const key = m[1];
        const val = m[2].trim().replace(/^"|"$/g, "");
        if (val === "") {
          // empty value signals start of an array (e.g. "tags:")
          meta[key] = [];
          arrKey = key;
        } else {
          meta[key] = val;
          arrKey = null;
        }
      }
      // Array items: "  - value"
      const arr = line.match(/^\s+-\s+(.*)$/);
      if (arr && arrKey) {
        meta[arrKey].push(arr[1].trim().replace(/^"|"$/g, ""));
      }
    });
    fs.writeFileSync(path.join(stage, "metadata.json"), JSON.stringify(meta, null, 2), "utf8");
  }

  // Copy optional companion files (references/, scripts, etc.)
  if (fs.existsSync(assetPath)) {
    copyDir(assetPath, stage);
  }

  // Zip the stage contents
  if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
  try {
    execSync(`cd "${stage}" && zip -r "${zipPath}" .`, { stdio: "ignore" });
    count++;
    console.log(`Zipped: ${slug}.zip`);
  } catch (e) {
    console.error(`Failed to zip ${slug}:`, e.message);
  }

  // Clean up stage
  fs.rmSync(stage, { recursive: true, force: true });
}

// Clean up top-level stage dir
const topStage = path.join(__dirname, "..", ".tmp-zip-stage");
if (fs.existsSync(topStage)) fs.rmSync(topStage, { recursive: true, force: true });

console.log(`\nTotal zips created: ${count}`);

function copyDir(src, dest) {
  fs.readdirSync(src).forEach(entry => {
    const srcPath = path.join(src, entry);
    const destPath = path.join(dest, entry);
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true });
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}
