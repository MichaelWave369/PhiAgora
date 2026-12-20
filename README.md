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

## R02 · Authorized source gateway
93 chapter links across five LibriVox editions (over 50 hours by the catalog's listed durations): [Jung](https://librivox.org/collected-papers-on-analytical-psychology-by-carl-gustav-jung/), [James](https://librivox.org/varieties-of-religious-experience-by-william-james/), [Marcus Aurelius](https://librivox.org/the-meditations-of-marcus-aurelius/), [Lao Tzu](https://librivox.org/the-tao-teh-king-by-lao-tze/), [Plato](https://librivox.org/apology-by-plato/). Source lists inspected 2026-12-20; the exact 64 kbps media links and named readers are preserved. Public domain in the USA according to each catalog page; users elsewhere should verify rights. These are human narrations of texts, not original historical voices or current scientific advice. No audio bytes are bundled and no sources prefetch on opening the catalog. Official Alan Watts and Ram Dass hubs are link-only, not a direct streaming authorization. Play edition replaces queue with its chapters; Add edition appends without duplicates. Play all replaces queue with all 93 sections. Remote streaming needs connectivity; provider availability and device sleep/lock screen playback remain separate from local playback tests.

### Try on your phone (after review/merge)
In GitHub repository Settings → Pages, select GitHub Actions as source. Run **Publish PhiAgora (manual)** from Actions on main. It builds and tests before deploying to the repository's Pages URL. No automatic deployment is configured. For local development use npm run dev; for a production preview use npm run build followed by npm run preview. Do not open dist/index.html directly; browser modules and service workers require an HTTP(S) origin. For local-first private media, use the same origin/profile when reopening.
