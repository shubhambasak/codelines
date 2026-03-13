# Arch Linux installation

## Prerequisites

- Node.js: `sudo pacman -S nodejs`
- Git: `sudo pacman -S git`

## Install from source

```bash
git clone https://github.com/shubhambasak/codelines.git
cd codelines
node index.js
```

## Global install (optional)

```bash
cd codelines
npm link
```

Then run from any directory:

```bash
codelines
codelines /path/to/project
```

## PKGBUILD (local build)

From the cloned repo:

```bash
cd codelines
makepkg -si
```

This installs `codelines` to `/usr/bin`. Run from any project:

```bash
codelines
```
