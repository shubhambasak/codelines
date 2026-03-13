# codelines

Count lines of code in your project and store snapshots with date in a TXT file and JSON.

## Install on Arch Linux

### Option 1: Clone and run

```bash
# Install Node.js (if not already installed)
sudo pacman -S nodejs

# Clone the repository
git clone https://github.com/shubhambasak/codelines.git
cd codelines

# Run
node index.js
```

### Option 2: Global install via npm

```bash
sudo pacman -S nodejs npm
git clone https://github.com/shubhambasak/codelines.git
cd codelines
npm install
npm link   # makes `codelines` available globally
```

### Option 3: PKGBUILD (AUR)

See [docs/arch-install.md](docs/arch-install.md) for PKGBUILD-based installation.

## Usage

From your project directory:

```bash
node /path/to/codelines/index.js
# or, if linked: codelines
```

Scan a specific directory:

```bash
node index.js /path/to/your/project
```

## Output

Results are stored in the **project you scan** (in a `data/` folder):

- **TXT log** — `data/codelines.txt` — one line per day: `YYYY-MM-DD<TAB>total_lines`
- **JSON snapshots** — `data/snapshots/YYYY-MM-DD.json` — full stats including per-language counts

Tip: add `data/` to your project's `.gitignore` if you don't want to track these files.

### Example `codelines.txt`

```
2026-01-31	149
2026-03-13	312
```

### Example `snapshots/2026-03-13.json`

```json
{
  "date": "2026-03-13",
  "project": "my-project",
  "total": 312,
  "byLanguage": {
    "JavaScript": 200,
    "Python": 112
  }
}
```

## Supported languages

- JavaScript (`.js`)
- TypeScript (`.ts`)
- Python (`.py`)
- C (`.c`), C++ (`.cpp`)
- Go (`.go`)
- HTML (`.html`), CSS (`.css`)

## Ignored directories

`node_modules`, `.git`, `dist`, `build`, and hidden directories are skipped.

## License

MIT — see [LICENSE](LICENSE).
