# ΦAgora — Operation Eternal Echo

Open-source local-first intellectual audio library. MIT source code, not a license for third-party recordings.

## R00
React + TypeScript + Vite; responsive shell, install manifest, versioned local storage contracts and deterministic tests. App shell caching is limited to the built same-origin assets. No third-party calls, analytics or accounts. No audio playback yet.

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run dev
````

## Ladder
R00 foundation · R01 continuous player · R02 authorized gateways · R03 thinker registry · R04 library · R05 Seven Halls · R06 offline sanctuary · R07 transcription · R08 thought capture · R09 knowledge constellation · R10 governed integration. No automatic cross-repository writes, inference, uploads or deployment.

## Guardian
Authentic recordings, human readings, synthetic narration, generated commentary and user media are separate types. Keep source, attribution and rights evidence. Link-only content never enters the player. Personal notes/media stay local. Offline cache is not backup. No bypass of DRM/paywalls, no assumption that a historical text makes a modern recording public domain. Browser behavior and physical mobile devices require separate verification.

## R01 · Continuous audio
Select your authorized audio files; they are saved to IndexedDB on this device (up to 512 MiB per file, 50 files per selection). One persistent audio element advances the queue on native ended events, with previous/next, volume, speed, shuffle order, repeat and absolute-deadline sleep timer. Open Queue to reorder or remove tracks. A reload restores the last saved position and waits for a Play gesture (browser autoplay restriction). If a track fails, playback pauses and exposes retry/next rather than skipping silently. Device sleep, lock screen and browser background throttling may interrupt playback or timer accuracy; physical phones are not qualified. IndexedDB quota/eviction applies; keep your originals. No automatic upload or remote media.
