const fs = require("fs");
const path = require("path");

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function saveSnapshot({ total, byLanguage }, projectPath) {
  const today = getTodayDate();
  const resolvedPath = projectPath ? path.resolve(projectPath) : process.cwd();
  const projectName = path.basename(resolvedPath);

  const snapshotDir = path.join(resolvedPath, "data", "snapshots");

  ensureDir(snapshotDir);

  const snapshotPath = path.join(
    snapshotDir,
    `${today}.json`
  );

  const snapshot = {
    date: today,
    project: projectName,
    total,
    byLanguage,
  };

  fs.writeFileSync(
    snapshotPath,
    JSON.stringify(snapshot, null, 2)
  );

  // Write to TXT log: date, total lines (one entry per day)
  const logDir = path.join(resolvedPath, "data");
  ensureDir(logDir);
  const logPath = path.join(logDir, "codelines.txt");
  const logLine = `${today}\t${total}\n`;
  let existing = "";
  if (fs.existsSync(logPath)) {
    existing = fs.readFileSync(logPath, "utf-8");
    const lines = existing.split("\n").filter(Boolean);
    const otherDays = lines.filter((line) => !line.startsWith(today + "\t"));
    existing = otherDays.join("\n") + (otherDays.length ? "\n" : "");
  }
  fs.writeFileSync(logPath, existing + logLine);

  return snapshotPath;
}


function loadSnapshot(date, projectPath) {
  const base = projectPath ? path.resolve(projectPath) : path.join(__dirname, "..");
  const snapshotPath = path.join(base, "data", "snapshots", `${date}.json`);

  if (!fs.existsSync(snapshotPath)) {
    return null;
  }

  const raw = fs.readFileSync(snapshotPath, "utf-8");
  return JSON.parse(raw);
}


module.exports = { saveSnapshot, loadSnapshot };

