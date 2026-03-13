# Usage

## Basic scan

Run from your project root:

```bash
node index.js
```

Or from anywhere:

```bash
node /path/to/codelines/index.js /path/to/your/project
```

## Output files

All output is written to the scanned project's `data/` directory:

| File | Location | Format |
|------|----------|--------|
| TXT log | `<project>/data/codelines.txt` | `date<TAB>lines` |
| JSON snapshots | `<project>/data/snapshots/YYYY-MM-DD.json` | Full stats per day |

Running multiple times per day updates the same day's entry in the TXT log.

## Diff utilities

From your project directory:

```bash
node /path/to/codelines/tracker/testDiff.js
# or: node /path/to/codelines/tracker/testDiff.js /path/to/project
```

Check if yesterday's snapshot exists:

```bash
node /path/to/codelines/tracker/checkYesterday.js [project-path]
```

## Environment

- Runs in the current working directory by default
- `data/` must be writable (created automatically)
