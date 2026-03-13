const { getDateNDaysAgo } = require("./date");

console.log("Today     :", getDateNDaysAgo(0));
console.log("Yesterday :", getDateNDaysAgo(1));
console.log("7 days ago:", getDateNDaysAgo(7));

