const fs = require("fs");
const path = require("path");


function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/* ---------- CONFIG ---------- */

const LANGUAGE_MAP = {
  ".js": "JavaScript",
  ".ts": "TypeScript",
  ".cpp": "C++",
  ".c": "C",
  ".py": "Python",
  ".html": "HTML",
  ".css": "CSS",
  ".go": "Go",
};

const IGNORE_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
]);

/* ---------- HELPERS ---------- */

function isIgnoredDir(name) {
  return name.startsWith(".") || IGNORE_DIRS.has(name);
}

function countNonEmptyLines(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  return content
    .split("\n")
    .filter(line => line.trim() !== "")
    .length;
}

/* ---------- SCANNER ---------- */

function scanDirectory(dirPath, stats) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (!isIgnoredDir(entry.name)) {
        scanDirectory(fullPath, stats);
      }
      continue;
    }

    const ext = path.extname(entry.name);
    if (!LANGUAGE_MAP[ext]) continue;

    const lang = LANGUAGE_MAP[ext];
    const lines = countNonEmptyLines(fullPath);

    stats.total += lines;
    stats.byLanguage[lang] =
      (stats.byLanguage[lang] || 0) + lines;
  }
}

/* ---------- ENTRY ---------- */

function scanProject(projectPath) {
  const stats = {
    total: 0,
    byLanguage: {},
  };

  scanDirectory(projectPath, stats);
  return stats;
}

/* ---------- RUN ---------- */

module.exports = { scanProject };

const { saveSnapshot } = require("../tracker/snapshot");

if (require.main === module) {
  const PROJECT_ROOT = process.cwd();
  const result = scanProject(PROJECT_ROOT);

  console.log("📊 LOC Snapshot");
  console.log("Total Lines:", result.total);
  console.table(result.byLanguage);

  const snapshotPath = saveSnapshot(result, PROJECT_ROOT);
  console.log("💾 Snapshot saved at:", snapshotPath);
}


