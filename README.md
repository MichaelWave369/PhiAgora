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

## Night library · December 27 expansion

41 additional sections (12 h 26 min by listed chapter durations), bringing the catalog to 134 sections in ten editions. Exact 64 kbps Play URLs, readers and durations are taken from these LibriVox catalog pages:

- [The Enchiridion — Epictetus](https://librivox.org/the-enchiridion-by-epictetus/) · 5 sections
- [The Book of Tea — Kakuzō Okakura](https://librivox.org/the-book-of-tea-by-okakura-kakuzo/) · 6 sections
- [Sidelights on Relativity — Albert Einstein](https://librivox.org/sidelights-on-relativity-by-albert-einstein/) · 2 sections
- [Relativity: The Special and General Theory — Albert Einstein](https://librivox.org/relativity-by-albert-einstein/) · 13 sections
- [The Problems of Philosophy — Bertrand Russell](https://librivox.org/the-problems-of-philosophy-by-bertrand-russell/) · 15 sections

The **Play bedtime queue · 90 min timer** button replaces the current queue with The Book of Tea, The Enchiridion, Tao Teh King and Sidelights on Relativity. Each edition uses one reader; audio loudness, pacing and sleep suitability have not been measured. Repeat and shuffle are off for this queue; existing speed and volume are retained. Adjust the timer in the player (including up to eight hours), or turn it off. Bedtime listening is for winding down and learning while awake; it is not a claim of learning complex new material while asleep. Historical works are not modern scientific or medical guidance; LibriVox warns that some spoken formulas in Relativity contain transcription errors. Catalog provenance verified; live media playback and device sleep behavior are not verified by catalog inspection.

## Four themed shelves - December 28 expansion

16 requested works or clearly labeled selections, 453 additional sections (155 h 03 min by the source catalog durations); 26 editions and 587 sections total. The original bedtime queue and existing IDs remain unchanged. Each row is linked to its actual LibriVox catalog with exact 64 kbps play links, named readers and historical translator attribution where applicable. Zhuangzi is the Giles selection, not a complete Zhuangzi; Emerson is the single Self-Reliance essay and Tesla is the six autobiographical parts from My Inventions and Other Works. Historical texts are not current medical or scientific guidance. No audio is bundled.

### Shadow and self

- [The Interpretation of Dreams](https://librivox.org/the-interpretation-of-dreams-by-sigmund-freud/) - Sigmund Freud; 47 sections.
- [Thus Spake Zarathustra](https://librivox.org/thus-spake-zarathustra-by-friedrich-nietzsche/) - Friedrich Nietzsche; 81 sections.
- [Moral Letters to Lucilius](https://librivox.org/moral-letters-to-lucilius-epistulae-morales-ad-lucilium-by-lucius-annaeus-seneca/) - Lucius Annaeus Seneca; 125 sections.

### Nature and the hills

- [Walden](https://librivox.org/walden-by-henry-david-thoreau/) - Henry David Thoreau; 23 sections.
- [Leaves of Grass](https://librivox.org/leaves-of-grass-by-walt-whitman/) - Walt Whitman; 34 sections.
- [The Dhammapada](https://librivox.org/the-dhammapada-translated-by-f-max-mueller/) - Traditional Buddhist text; 7 sections.
- [Bhagavad Gita](https://librivox.org/bhagavad-gita-by-sir-edwin-arnold/) - Traditional Hindu scripture; 19 sections.
- [Musings of a Chinese Mystic — Selections from Chuang Tzu](https://librivox.org/musings-of-a-chinese-mystic-by-lionel-giles/) - Zhuangzi / Lionel Giles; 14 sections.

### Bridge builders

- [Self-Reliance (from Essays, First Series)](https://librivox.org/essays-first-series-by-ralph-waldo-emerson/) - Ralph Waldo Emerson; 1 sections.
- [Narrative of the Life of Frederick Douglass](https://librivox.org/narrative-of-the-life-of-frederick-douglass-by-frederick-douglass/) - Frederick Douglass; 14 sections.
- [The Souls of Black Folk](https://librivox.org/souls-of-black-folks-by-web-du-bois/) - W. E. B. Du Bois; 18 sections.
- [Flatland: A Romance of Many Dimensions](https://librivox.org/flatland-a-romance-of-many-dimensions-by-edwin-abbott-abbott/) - Edwin Abbott Abbott; 9 sections.

### Wonder with receipts

- [On the Origin of Species (6th edition)](https://librivox.org/the-origin-of-species-by-natural-selection-by-charles-darwin/) - Charles Darwin; 29 sections.
- [My Inventions (six autobiographical parts)](https://librivox.org/my-inventions-by-nikola-tesla/) - Nikola Tesla; 6 sections.
- [Meditations on First Philosophy](https://librivox.org/meditations-on-first-philosophy-by-rene-descartes/) - René Descartes; 9 sections.
- [Pragmatism](https://librivox.org/pragmatism-by-william-james/) - William James; 17 sections.

## Listener desk · January 2, 2027

Search, length filters, per-edition resume, device-only favorites, timestamped notes, keyboard seek, and a 45-second sleep fade are local to the browser. Nothing in that desk is uploaded. An optional ambient file loops under the voice on this device only; it is not mixed into the LibriVox files and it is not a medical or sleep-learning claim.

Three named queues sit beside the original bedtime queue. Morning contemplation is the Enchiridion, As a Man Thinketh, and The Majesty of Calmness, with a 45-minute timer. Deep focus is the Meditations, then The Kybalion. Walk with the hills is The Book of Tea, the Dhammapada, and the Rubaiyat.

## Echo editions · January 2, 2027

7 solo-reader works, 69 sections (19 h 58 min by the catalog durations). Exact 64 kbps play links, reader labels, and durations were taken from the LibriVox catalog pages on 2027-01-02. Existing edition IDs are unchanged. No audio is bundled. Historical texts are not current scientific, legal, or medical guidance.

### Keys of mind

- [The Kybalion](https://librivox.org/the-kybalion-by-the-three-initiates-2/) - The Three Initiates, read by Audio Andrea; 16 sections.
- [As a Man Thinketh](https://librivox.org/as-a-man-thinketh-by-james-allen-2/) - James Allen, read by Audio Andrea; 7 sections.
- [The Majesty of Calmness](https://librivox.org/the-majesty-of-calmness-by-william-george-jordan/) - William George Jordan, read by Audio Andrea; 7 sections.
- [Above Life's Turmoil](https://librivox.org/above-lifes-turmoil-by-james-allen/) - James Allen, read by Audio Andrea; 10 sections.

### Liberty, verse, and the candle

- [On Liberty](https://librivox.org/on-liberty-by-john-stuart-mill-2/) - John Stuart Mill, read by Bryn Roberts; 20 sections.
- [The Chemical History of a Candle](https://librivox.org/the-chemical-history-of-a-candle-by-michael-faraday/) - Michael Faraday, read by Availle; 8 sections.
- [The Rubaiyat of Omar Khayyam](https://librivox.org/the-rubaiyat-of-omar-khayyam-by-omar-khayyam/) - Omar Khayyam, translated by Edward FitzGerald, read by Alaaious; 1 section.

