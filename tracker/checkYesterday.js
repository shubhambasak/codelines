const { getDateNDaysAgo } = require("./date");
const { loadSnapshot } = require("./snapshot");

const yesterday = getDateNDaysAgo(1);
const projectPath = process.argv[2] || process.cwd();
const yesterdaySnapshot = loadSnapshot(yesterday, projectPath);

if (!yesterdaySnapshot) {
  console.log(`ℹ️ No snapshot found for ${yesterday}`);
} else {
  console.log(`✅ Snapshot found for ${yesterday}`);
  console.log(yesterdaySnapshot);
}

