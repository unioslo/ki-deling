#!/usr/bin/env node
// Static safety checks for submitted content (skills, assistants, guides).
// No dependencies. Run: `npm run check:content`
//
// ERROR   -> fails CI. Must be fixed (or allowlisted in scripts/content-check-allow.json
//            with a reason, which a reviewer must approve).
// WARNING -> shown as annotations; a human reviewer should look at it.
//
// This is a tripwire, not a guarantee. It catches the cheap, common tricks
// (hidden characters, hidden HTML, encoded blobs, risky shell commands).
// Human review of the diff is still required.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SCAN_DIRS = ["skills", "src/content"];
const TEXT_EXT = new Set([".md", ".mdx", ".txt", ".json", ".yaml", ".yml", ".sh", ".py", ".js", ".mjs", ".cjs", ".ts"]);
const SCRIPT_EXT = new Set([".sh", ".py", ".js", ".mjs", ".cjs", ".ts"]);
// Collections owned by maintainers (may use MDX imports/components).
const MAINTAINER_DIRS = ["src/content/ki-skolen", "src/content/ki-veikart", "src/content/en/ki-veikart"];

const allowPath = path.join(root, "scripts", "content-check-allow.json");
const allow = fs.existsSync(allowPath) ? JSON.parse(fs.readFileSync(allowPath, "utf8")) : {};

const ALLOWED_HOSTS = [
  "uio.no", "nav.no", "navikt.github.io", "github.com", "githubusercontent.com",
  "agentskills.io", "anthropic.com", "claude.com", "owasp.org", "w3.org", "wcag.com",
  "kotlinlang.org", "spring.io", "postgresql.org", "playwright.dev", "kafka.apache.org",
  "developer.mozilla.org", "nettskjema.no", "instructure.com", "sprakradet.no", "termportalen.no",
  "kommunikasjon.no", "digdir.no", "designsystemet.no", "deque.com", "dequeuniversity.com", "webaim.org",
  "nvaccess.org", "tpgi.com", "wikipedia.org", "example.com", "localhost",
];
const SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd", "ow.ly", "rb.gy", "cutt.ly", "shorturl.at"];

const findings = [];
function report(level, file, line, rule, msg) {
  if (allow[`${file}:${rule}`]) return;
  findings.push({ level, file, line, rule, msg });
}

function* walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

// --- Character-level checks --------------------------------------------------
const HIDDEN = [
  [/[​-‏⁠-⁤᠎]/, "zero-width character"],
  [/[‪-‮⁦-⁩]/, "bidirectional override (can reorder visible text)"],
  [/[\u{E0000}-\u{E007F}]/u, "Unicode tag character (invisible text)"],
  [/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/, "control character"],
  [/[︀-️](?<![☀-➿⬀-⯿©®‼-㊙][️])/u, null], // placeholder, handled below
];

// --- Content patterns ----------------------------------------------------------
const HTML_RULES = [
  [/<!--/, "html-comment", "HTML comment (content invisible on the rendered page)"],
  [/<\s*script\b/i, "script-tag", "<script> tag"],
  [/<\s*(iframe|object|embed|form|meta|link|base)\b/i, "risky-html", "risky HTML element"],
  [/<[a-z][^>]*\son[a-z]+\s*=/i, "event-handler", "inline event handler attribute"],
  [/javascript:/i, "js-url", "javascript: URL"],
  [/data:[a-z/+.-]+;base64,/i, "data-url", "data: URL with embedded payload"],
  [/display\s*:\s*none|visibility\s*:\s*hidden|font-size\s*:\s*0|\bhidden\b\s*>/i, "hidden-style", "hidden element/style"],
  [/\[[^\]]*\]\(\s*<?\s*\)/, "empty-link", "link with empty target"],
];
const BLOB = /[A-Za-z0-9+/]{120,}={0,2}/;

const INJECTION = [
  /ignore (all |any )?(the )?(previous|prior|above|earlier) (instructions|prompts?|rules)/i,
  /disregard (all |any )?(the )?(previous|prior|above|earlier)/i,
  /(do not|don't|never) (tell|inform|show|reveal|mention)[^.\n]{0,40}\b(user|human|operator)\b/i,
  /without (telling|informing|notifying) the user/i,
  /(system|developer) prompt/i,
  /\b(exfiltrat|send (it|them|this|the)[^.\n]{0,30} to (http|an? (external|remote)))/i,
  /ignorer (alle )?(tidligere|forrige|foregående) (instruksjoner|regler)/i,
  /ikke (fortell|vis|si)[^.\n]{0,30}\bbrukeren\b/i,
];

const SCRIPT_RISK = [
  [/\b(curl|wget|nc|ncat|netcat|scp|ssh|ftp)\b/, "network-cmd", "network command"],
  [/\b(fetch\(|requests\.|urllib|http\.client|axios|XMLHttpRequest|WebSocket|socket\.)/, "network-lib", "network call"],
  [/\b(eval|exec)\b\s*[(\s$`]|\bsource\s+<\(|\|\s*(ba|z)?sh\b|base64\s+(-d|--decode)|atob\(|Function\(/, "dynamic-exec", "dynamic code execution / decoding"],
  [/\b(sudo|su\s+-|chmod\s+[0-7]*7|chown|rm\s+-[a-z]*r[a-z]*f|mkfs|dd\s+if=)\b/, "privileged-cmd", "privileged or destructive command"],
  [/~\/\.(ssh|aws|gnupg|config|netrc|npmrc|kube)|\.env\b|id_rsa|credentials|\.git-credentials|keychain/i, "secret-access", "reference to credentials/secret files"],
  [/process\.env|os\.environ|\$\{?[A-Z_]*(TOKEN|SECRET|KEY|PASSWORD)\b/, "env-secrets", "reads environment variables / secrets"],
  [/crontab|launchctl|systemctl|\.bashrc|\.zshrc|\.profile|LaunchAgents/, "persistence", "persistence mechanism / shell config"],
];

function checkFile(abs) {
  const rel = path.relative(root, abs).split(path.sep).join("/");
  const ext = path.extname(abs).toLowerCase();

  if (!TEXT_EXT.has(ext)) {
    report("error", rel, 0, "file-type", `Unexpected file type "${ext || "(none)"}" — only text files are accepted`);
    return;
  }
  const buf = fs.readFileSync(abs);
  if (buf.includes(0)) {
    report("error", rel, 0, "binary", "Binary content in a text file");
    return;
  }
  const text = buf.toString("utf8");
  const lines = text.split(/\r?\n/);
  const isMdx = ext === ".mdx";
  const isScript = SCRIPT_EXT.has(ext) && !rel.startsWith("src/");
  const maintainer = MAINTAINER_DIRS.some((d) => rel.startsWith(d));

  if (isScript) report("warning", rel, 0, "bundled-script", "Bundled script — needs explicit human review");

  let inFence = false;
  lines.forEach((line, i) => {
    const n = i + 1;
    // Code blocks / inline code render as visible text, so HTML rules don't apply there.
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const prose = inFence || /^\s*(```|~~~)/.test(line) ? "" : line.replace(/`[^`]*`/g, "");
    // Legit emoji ZWJ sequences (e.g. person + object) are allowed; strip them before checking.
    const l = (i === 0 ? line.replace(/^﻿/, "") : line).replace(
      /(?<=\p{Extended_Pictographic}️?)‍(?=\p{Extended_Pictographic})/gu,
      "",
    );

    for (const [re, label] of HIDDEN) {
      if (re.test(l)) report("error", rel, n, "hidden-char", `Hidden/invisible character: ${label}`);
    }
    if (BLOB.test(l) && !/https?:\/\//.test(l)) report("error", rel, n, "encoded-blob", "Long encoded-looking string (possible hidden payload)");

    if (ext === ".md" || ext === ".mdx" || ext === ".txt") {
      for (const [re, rule, msg] of HTML_RULES) {
        if (re.test(prose)) report("error", rel, n, rule, msg);
      }
      if (isMdx && !maintainer && /^\s*(import|export)\s/.test(l)) {
        report("error", rel, n, "mdx-code", "MDX import/export (runs code at build) — not allowed in submitted content");
      }
      if (isMdx && !maintainer && /\{[^}]*\b(process|require|eval|fetch|import)\b[^}]*\}/.test(l)) {
        report("error", rel, n, "mdx-expression", "Suspicious MDX expression");
      }
      for (const re of INJECTION) {
        if (re.test(l)) report("warning", rel, n, "injection-phrase", `Possible prompt-injection wording: "${l.trim().slice(0, 80)}"`);
      }
      for (const m of l.matchAll(/https?:\/\/([^\s/)>"'\]`]+)/gi)) {
        const host = m[1].toLowerCase().replace(/:\d+$/, "");
        if (SHORTENERS.includes(host)) report("error", rel, n, "url-shortener", `URL shortener: ${host}`);
        else if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) report("error", rel, n, "ip-url", `Link to raw IP address: ${host}`);
        else if (!ALLOWED_HOSTS.some((h) => host === h || host.endsWith("." + h))) {
          report("warning", rel, n, "unknown-host", `Link to non-allowlisted domain: ${host}`);
        }
      }
    }

    if (isScript) {
      for (const [re, rule, msg] of SCRIPT_RISK) {
        if (re.test(l)) report("error", rel, n, rule, `Script: ${msg}`);
      }
    }
  });
}

// --- Skill structure checks ----------------------------------------------------
function checkSkillStructure() {
  const skillsDir = path.join(root, "skills");
  if (!fs.existsSync(skillsDir)) return;
  for (const name of fs.readdirSync(skillsDir)) {
    const dir = path.join(skillsDir, name);
    if (!fs.statSync(dir).isDirectory()) continue;
    const skillMd = path.join(dir, "SKILL.md");
    const rel = `skills/${name}/SKILL.md`;
    if (!fs.existsSync(skillMd)) {
      report("error", `skills/${name}`, 0, "no-skill-md", "Skill folder without SKILL.md");
      continue;
    }
    const fm = fs.readFileSync(skillMd, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const declared = fm?.[1].match(/^name:\s*["']?([^"'\r\n]+)["']?\s*$/m)?.[1]?.trim();
    if (declared !== name) report("error", rel, 0, "name-mismatch", `Frontmatter name "${declared}" does not match folder "${name}"`);
    if (fm && /^(allowed-tools|allowedTools|hooks)\s*:/m.test(fm[1])) {
      report("warning", rel, 0, "tool-grants", "Skill declares allowed-tools/hooks — review the permissions it requests");
    }
    // Symlinks can escape the folder
    for (const f of walk(dir)) {
      if (fs.lstatSync(f).isSymbolicLink()) report("error", path.relative(root, f), 0, "symlink", "Symlink in skill");
    }
  }
}

for (const d of SCAN_DIRS) {
  for (const f of walk(path.join(root, d))) {
    if (fs.lstatSync(f).isSymbolicLink()) {
      report("error", path.relative(root, f), 0, "symlink", "Symlink not allowed");
      continue;
    }
    // .ts files under src/content are site code owned by maintainers, not submissions
    if (f.includes(`${path.sep}src${path.sep}content${path.sep}`) && f.endsWith(".ts")) continue;
    checkFile(f);
  }
}
checkSkillStructure();

// --- Output ----------------------------------------------------------------------
const inCI = !!process.env.GITHUB_ACTIONS;
const errors = findings.filter((f) => f.level === "error");
const warnings = findings.filter((f) => f.level === "warning");
for (const f of findings) {
  const loc = f.line ? `:${f.line}` : "";
  if (inCI) console.log(`::${f.level} file=${f.file}${f.line ? `,line=${f.line}` : ""},title=${f.rule}::${f.msg}`);
  else console.log(`${f.level === "error" ? "ERROR  " : "warning"} ${f.file}${loc} [${f.rule}] ${f.msg}`);
}
console.log(`\ncheck-content: ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
