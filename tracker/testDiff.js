const { loadSnapshot } = require("./snapshot");
const { getDateNDaysAgo } = require("./date");
const {
  computeDailyDelta,
  computeLanguageDelta,
} = require("./diff");

const today = getDateNDaysAgo(0);
const yesterday = getDateNDaysAgo(1);
const projectPath = process.argv[2] || process.cwd();

const todaySnap = loadSnapshot(today, projectPath);
const yesterdaySnap = loadSnapshot(yesterday, projectPath);

if (!todaySnap) {
  console.log("❌ No snapshot for today");
  process.exit(1);
}

const totalDelta = computeDailyDelta(todaySnap, yesterdaySnap);
const langDelta = computeLanguageDelta(todaySnap, yesterdaySnap);

console.log("📈 Total LOC Delta");
console.log(totalDelta);

console.log("\n🧠 Per-Language Delta");
console.table(langDelta);

