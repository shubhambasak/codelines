const { loadSnapshot } = require("./snapshot");

const today = new Date().toISOString().slice(0, 10);
const projectPath = process.argv[2] || process.cwd();
const snapshot = loadSnapshot(today, projectPath);

if (!snapshot) {
  console.log("❌ No snapshot found");
} else {
  console.log("✅ Snapshot loaded");
  console.log(snapshot);
}

