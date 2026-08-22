# Now Playing — Desktop Widget

Shows your currently playing Spotify track as a live, blurred album-art background,
with track title/artist bottom-left and a lyrics toggle top-right.

## What this is (and isn't)

This runs as a small always-on-top **widget window**, not literally pinned behind
your desktop icons like a wallpaper engine app. True "sits behind icons" wallpaper
requires OS-specific native hooks (different on Windows vs Mac, and fragile across
updates). This gets you the exact visual/behavior you described — you just position
the window where you want it (e.g. resize it to fill a second monitor). If you want,
I can take a pass at real wallpaper-layer embedding next as a v2.

## One-time setup

1. **Install Node.js** if you don't have it (nodejs.org).
2. **Create a Spotify app**: go to https://developer.spotify.com/dashboard →
   Create app.
   - App name/description: anything.
   - Redirect URI: `http://127.0.0.1:8888/callback` (must match exactly).
   - Save, then copy the **Client ID** shown on the app page.
3. **Install dependencies**, from this folder:
   ```
   npm install
   ```
4. **Run it**:
   ```
   npm start
   ```
5. Paste your Client ID into the widget, click **Connect Spotify**, log in and
   approve access. It'll redirect back and start showing whatever's playing.

## Using it

- Play something on Spotify (any device — phone, desktop app, web player all work,
  since it reads your Spotify account's playback state, not a specific app).
- Background, title, and artist update automatically every ~3 seconds.
- Toggle **Lyrics** top-right to slide up a lyrics panel (plain, unsynced lyrics via
  a free public lyrics API — not all tracks will have a match).
- Drag the window by clicking anywhere on its background to move it.

## Notes

- Your login token refreshes automatically; you shouldn't need to reconnect often.
- If the widget says "session expired," just click Connect again.
- Lyrics come from a third-party lookup (lyrics.ovh) — coverage isn't complete,
  especially for newer or less mainstream tracks.
