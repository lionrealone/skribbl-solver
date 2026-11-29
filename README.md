# Skribbl Solver

Unofficial browser extension that suggests skribbl.io words from the on-screen letter hints.

Works with **Firefox**, **LibreWolf**, **Chrome**, **Edge**, **Brave**, and other Chromium browsers.

Local word banks for **English**, **German**, **Spanish**, **French**, and **Korean**. No accounts, no remote API calls, no analytics.

## Features

- Live language switch in the floating panel
- Pattern matching against local word banks
- Suggestions update as letters are revealed
- Favorites per language (right-click a word)
- One click fills the chat input
- Fully offline after install

## Requirements

- A desktop browser with extension support
- Access to [skribbl.io](https://skribbl.io/)

## Install

### Firefox / LibreWolf

**Temporary (dev)**

1. Open `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…**
3. Select `manifest.json` from this folder
4. Open skribbl.io and use the floating button

**From file (`.xpi`)**

1. Optional in LibreWolf: `about:config` → `xpinstall.signatures.required` → `false`
2. Open `about:addons` → gear → **Install Add-on From File…**
3. Select `skribbl-solver.xpi`

### Chrome / Edge / Brave / Opera

1. Open the extensions page:
   - Chrome / Brave: `chrome://extensions`
   - Edge: `edge://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select this project folder (the one that contains `manifest.json`)
5. Open skribbl.io and use the floating button

## Pack builds

### Firefox `.xpi`

```powershell
powershell -ExecutionPolicy Bypass -File .\pack-xpi.ps1
```

This writes `skribbl-solver.xpi` with forward-slash paths (required for nested `words/` files).

### Chromium

Zip the same files and load via developer mode, or keep the folder unpacked.

## Usage

1. Join a skribbl.io lobby
2. Open the solver panel
3. Choose the same language as the lobby
4. Watch suggestions update with the hints
5. Left-click a word to put it into chat
6. Right-click a word to toggle favorites

## Project structure

```text
skribbl-solver/
├── manifest.json
├── content.js
├── words/
│   ├── en.json
│   ├── de.json
│   ├── es.json
│   ├── fr.json
│   ├── ko.json
│   └── catalog.json
├── icons/
├── pack-xpi.ps1
├── LICENSE
└── README.md
```

## Privacy

- Matching and favorites stay on your device
- Favorites are stored in extension local storage
- No tracking and no network requests for solving
- Word lists are shipped inside the extension

## Disclaimer

Unofficial fan project for personal / educational use. Not affiliated with skribbl.io. Respect the game rules and other players. skribbl.io branding remains property of its owners.

## License

MIT. See `LICENSE`.

## Author

[lionrealone](https://github.com/lionrealone)
