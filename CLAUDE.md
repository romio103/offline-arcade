# Offline Arcade – project guide

100 offline games (easy/medium/hard) plus multiplayer over local Wi-Fi, shipped as:
- **Android app** – a WebView wrapper (`app/`). Built by GitHub Actions (`.github/workflows/build-apk.yml`) and
  published to the `latest` release as `OfflineArcade.apk`.
- **Web app for iPhone/iPad/Mac** – `web/` published to GitHub Pages (`.github/workflows/pages.yml`):
  https://romio103.github.io/offline-arcade/ (installable, works offline via `web/sw.js`).

## Where the code is
- `tools/src/base.html` – page shell, menu, shared helpers (`$`, `store`, `best`, `avail`, `makeCtx`, `swipe`, `padBtn`, `start`, `api.end`).
- `tools/src/batch*.js` – the games. Each game is `GAMES.push({id,name,icon,tag,desc,levels,init(stage,level,api,ctx)})`.
  Tags: t=Thinking a=Arcade b=Board w=Word c=Cards. Use `ctx.every/after/on/loop` so timers and listeners clean up.
- `tools/src/batch8a_chesslib.js` – shared chess rules. `batch8b_duel.js` – Wi-Fi lobby, QR codes, `NET` connection, 10 two-player games.
  `batch8c_party.js` – group games for up to 8 phones.
- `tools/src/sw.js` – offline cache for the web app.
- `app/src/main/java/.../MainActivity.java` – WebView + JS bridge `AndroidHost` (startHost/stopHost/gateway/localIps), creates a
  local-only hotspot. `LocalServer.java` – tiny HTTP + WebSocket relay on port 8080 (serves the page so iPhones can join in Safari).

## Build and release
1. Edit files in `tools/src/`.
2. `python3 tools/build.py` → regenerates `web/index.html`, `app/src/main/assets/index.html`, `web/sw.js`.
3. Bump `versionCode`/`versionName` in `app/build.gradle` for Android updates.
4. Commit and push to `main`: both workflows rebuild and publish automatically.

## Multiplayer protocol (WebSocket, relayed to all other clients)
`peer` (server: client count) · `who`/`hello` (roster) · `start` {g, first, pl:[hostId, oppId]} two-player ·
`pstart` {g, pl:[ids], seed} group game · `mv` {m, from} · `lobby`. The host must be the Android app; iPhones join only.
