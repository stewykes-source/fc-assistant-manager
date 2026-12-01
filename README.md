# FC Assistant Manager

A local-first, data-driven companion for EA SPORTS FC Career Mode. Built to support FC 26 first, with a game-version adapter boundary for future editions.

> **Status:** MVP foundation. This repository currently contains a working browser app with demo data, local persistence, squad tools, tactical presets, scouting scores, and CSV import/export. It does **not** bundle EA's proprietary player database or assets.

## Run locally

Requirements: Node.js 20+

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Features in this first build

- Dashboard with squad overview and quick-start actions
- Player database with search and position filters
- Add/edit players and import/export CSV
- Squad shortlist and role-fit ranking
- Tactical philosophy presets with editable formation, mentality, width, depth and build-up settings
- Transparent, deterministic scouting score (no AI model or API)
- Local browser persistence; data stays in this browser unless exported
- Installable PWA shell and GitHub Pages deployment workflow

## Data and licensing

The included players are fictional demonstration records. EA SPORTS FC names, ratings, player attributes, club data, badges, portraits and other game assets may be subject to copyright, database rights and licence restrictions. Bring your own legally obtained data using the CSV importer. This project is an independent fan-made tool and is not affiliated with or endorsed by EA.

## CSV format

Required headers: `name,age,position,club,overall,potential,value,wage,pace,shooting,passing,dribbling,defending,physical`

Optional: `nationality,preferredFoot,weakFoot,skillMoves,playstyles`

Positions may be separated with `|` (for example `ST|LW`). Ratings should be numeric.

## Architecture direction

- UI: React + TypeScript + Vite
- Core scoring: deterministic TypeScript functions
- Persistence: browser localStorage in the MVP, with an adapter seam for IndexedDB/SQLite
- Game data: versioned import adapters; canonical player records must remain separate from career-save player states
- Hosting: GitHub Pages (static); no server or paid AI API required

## Roadmap

1. Data schema, robust import validation and source provenance
2. Career save profiles and career-specific player state
3. Tactical role compatibility and instruction mappings by game version
4. Squad assessment and explainable recruitment recommendations
5. Youth development, contracts, transfers and season history
6. Offline storage migration and desktop wrapper
7. FC 27 adapter once its data format and game mappings are verified

## Disclaimer

This project is a fan-made companion. It does not modify game files or connect to EA services. Scores are estimates from configurable heuristics, not official EA ratings or guarantees.

## Live app

The GitHub Pages deployment is published at: https://stewykes-source.github.io/fc-assistant-manager/

The app is a local-first MVP. Squad changes and settings are stored in the current browser on the device; they are not synchronised between devices. The included player records are fictional demo data, not an official EA player database.
