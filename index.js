#!/usr/bin/env node
/**
 * codelines - Count lines of code and store snapshots
 * Usage: node index.js [path]
 *   path: directory to scan (default: current directory)
 */

const path = require("path");
const { scanProject } = require("./scanner/scan");
const { saveSnapshot } = require("./tracker/snapshot");

const targetPath = process.argv[2] || process.cwd();
const result = scanProject(path.resolve(targetPath));

console.log("📊 Codelines Snapshot");
console.log("Total Lines:", result.total);
if (Object.keys(result.byLanguage).length > 0) {
  console.table(result.byLanguage);
}

const resolvedPath = path.resolve(targetPath);
const snapshotPath = saveSnapshot(result, resolvedPath);
const logPath = path.join(resolvedPath, "data", "codelines.txt");
console.log("💾 JSON snapshot:", snapshotPath);
console.log("📝 TXT log:", logPath);
