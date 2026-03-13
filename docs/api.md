# API

## scanner/scan.js

### `scanProject(projectPath)`

Scans a directory recursively and counts non-empty lines by file extension.

**Parameters:**
- `projectPath` (string): Absolute or relative path to project root

**Returns:** `{ total: number, byLanguage: Record<string, number> }`

## tracker/snapshot.js

### `saveSnapshot({ total, byLanguage }, projectPath?)`

Saves a JSON snapshot and appends to `data/codelines.txt`.

**Parameters:**
- `total` (number): Total line count
- `byLanguage` (object): Per-language counts
- `projectPath` (string, optional): Used for project name in JSON

**Returns:** Path to the saved JSON file

### `loadSnapshot(date, projectPath?)`

Loads a snapshot by date string (`YYYY-MM-DD`). If `projectPath` is given, reads from that project's `data/snapshots/`; otherwise uses codelines' own data dir.

**Returns:** Snapshot object or `null` if not found

## tracker/diff.js

### `computeDailyDelta(todaySnapshot, yesterdaySnapshot)`

Returns `{ date, delta, note }` comparing total lines.

### `computeLanguageDelta(todaySnapshot, yesterdaySnapshot)`

Returns `Record<language, delta>` for per-language changes.

## tracker/date.js

### `getDateNDaysAgo(n)`

Returns date string `YYYY-MM-DD` for n days ago. Default `n = 1` (yesterday).
