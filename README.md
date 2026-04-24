# Launch Agent

macOS desktop app — real estate campaign generator. React + Electron.

## Download

Pre-built installer (unsigned — right-click → Open on first launch to bypass Gatekeeper):

- **[releases/Launch-Agent-0.1.0-x64.dmg](releases/Launch-Agent-0.1.0-x64.dmg)** — Intel Mac + Apple Silicon (via Rosetta 2)

Double-click the DMG, drag **Launch Agent** to **Applications**, eject, launch from Launchpad.

## Run locally

```
npm install
npm start
```

## Build the installable DMG (macOS only)

```
npm install
npm run dist
```

Output: `dist/Launch Agent-<version>-arm64.dmg` (and an Intel `x64` build).

`npm run dist` must be run on macOS — Apple's DMG tooling only exists there.
On Linux or Windows you can run `npm run pack` to get an unpacked directory
build for smoke-testing.

### Universal (arm64 + x64) DMG

```
npm run dist:mac
```

### Signed / notarised builds

The default config builds an **unsigned** DMG suitable for local install
(Gatekeeper will warn on first launch — right-click → Open). To ship a
signed build, set the Apple Developer identity in `package.json`
(`build.mac.identity`) and provide notarisation credentials via
`electron-builder` env vars (`APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD`,
`APPLE_TEAM_ID`).

## Project layout

- `main.js` — Electron main process (creates the window, loads `index.html`)
- `index.html` — renderer entry; loads React + Babel from `vendor/` and
  the JSX source files below
- `shell.jsx` — window chrome, sidebar, toolbar, coastal-gradient backdrop
- `ui.jsx` — reusable primitives (Button, Card, Field, Pill, CopyButton)
- `screens.jsx` — Dashboard, New Launch, Generating overlay, Results tabs
- `data.jsx` — three mock listings + fully-detailed launch packs
- `tweaks-panel.jsx` — dark-mode tweaks panel
- `vendor/` — vendored React 18 + Babel-standalone (for offline use)
