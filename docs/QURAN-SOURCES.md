# Quran tab — sources, rights and limitations

The Quran view ships a complete, offline Mushaf text with Tajweed colours
and streamed (optionally cached) audio for four reciters. Everything below
was verified on 2026-12-10 before implementation.

## Text and Tajweed encoding

- **Source:** Quran Foundation / Quran.com API v4,
  `GET /api/v4/quran/verses/uthmani_tajweed?chapter_number=N` (114 requests
  at build time only; the app never calls this at runtime).
- **Script / riwaya:** Uthmani script, **Hafs ʿan ʿĀṣim** — the reading of
  all bundled reciters below.
- **Tajweed:** the API returns genuine rule-encoded markup, e.g.
  `بِسْمِ <tajweed class=ham_wasl>ٱ</tajweed>للَّهِ …`. This is real
  per-segment colour data, not decoration on plain text. 34 verses nest
  tags (e.g. a `slnt` inside `madda_obligatory` in 2:190); the generator
  (`tools/build-quran-data.mjs`) flattens them with a stack parser.
- **Bundled output:** `js/quran-data.js` (114 surahs, 6,236 ayahs — counts
  asserted against the API's own chapter metadata at generation time).
  Markup is re-encoded as `[[class|segment]]`; the renderer builds DOM
  nodes with `textContent` only.
- **18 classes:** `end, ghunnah, ham_wasl, idgham_ghunnah,
  idgham_mutajanisayn, idgham_mutaqaribayn, idgham_shafawi,
  idgham_wo_ghunnah, ikhafa, ikhfa_shafawi, iqlab, laam_shamsiyah,
  madda_necessary, madda_normal, madda_obligatory, madda_permissible,
  qalaqah, slnt`. Sahib's palette in `css/views/quran.css` maps each class
  to a mid-tone colour legible in light and dark themes.
- **Font:** Scheherazade New (arabic subset, Regular + Bold, 166 KB total),
  SIL Open Font License 1.1 — `assets/fonts/licenses/scheherazade-OFL.txt`.
  Chosen for complete Quranic marks (U+06D6–06ED, U+08E2, waqf signs,
  Arabic-Indic ayah numbers) that the UI fonts lack.
- **Bismillah:** the API omits it from verse 1 except in surah 1, so the
  header line is stored once from 1:1 and reused (none for surah 9).

### Rights note (read before any public release)

The Quran text itself is classical and not copyrightable, but the API's
terms of use and the provenance/licence of the Tajweed encoding must be
confirmed before redistributing the bundled dataset publicly. Sahib's
distribution is already gated on rights clearance (see
`docs/DISTRIBUTION-READINESS.md`); this dataset joins that gate. Do not
publish installers claiming the text/Tajweed data is cleared until the
Quran Foundation API terms have been reviewed.

## Audio

All reciters are **murattal, Hafs ʿan ʿĀṣim**, matching the text. URL
patterns were taken from the Quran Foundation API
(`GET /api/v4/recitations/{id}/by_chapter/{n}` for per-ayah files,
`GET /api/v4/chapter_recitations/{id}/{n}` for per-surah files) and every
pattern below was spot-checked over HTTP (chapters 1, 2, 36, 114 and the
last ayahs of surah 2) before shipping.

| Reciter | Mode | URL pattern |
|---|---|---|
| Mishary Rashid Alafasy | per-ayah | `mirrors.quranicaudio.com/everyayah/Alafasy_128kbps/{SSSAAA}.mp3` |
| Mahmoud Khalil Al-Husary | per-ayah | `mirrors.quranicaudio.com/everyayah/Husary_64kbps/{SSSAAA}.mp3` |
| Abdul Rahman Al-Sudais | per-surah | `download.quranicaudio.com/qdc/abdurrahmaan_as_sudais/murattal/{N}.mp3` |
| Saud Al-Shuraim | per-ayah | `cdn.islamic.network/quran/audio/64/ar.saoodshuraym/{globalAyah}.mp3` |
| Amr Al-Basati (ḥadr) | per-surah | `media.way2quran.com/amr-al-basati/hafs-an-asim/{NNN}.mp3` |
| Yasser Salama (ḥadr) | per-surah | `media.way2quran.com/yasser-salama/hafs-an-asim/{NNN}.mp3` |
| Maher Al-Muaiqly | per-ayah | `cdn.islamic.network/quran/audio/128/ar.mahermuaiqly/{global}.mp3` |
| Abdul Basit Abdus Samad | per-ayah | `cdn.islamic.network/quran/audio/64/ar.abdulbasitmurattal/{global}.mp3` |
| Hani Ar-Rifai | per-ayah | `cdn.islamic.network/quran/audio/64/ar.hanirifai/{global}.mp3` |

Well-known reciters probed but not listed (no per-ayah edition found
under tested identifiers on IslamicNetwork): Abdullah Al-Matroud,
Abdullah Awad Al-Juhany, Abu Bakr Al-Shatri, Ibrahim Al-Akhdar.

The two ḥadr (fast-style) reciters come from Way2Quran's `style=hadr`
listing (also classified ḥadr by elforqaan/Islamway). Tempo was verified
by probing durations (ffprobe): al-Baqarah takes Amr Al-Basati 44 min and
Yasser Salama 76 min, against 93 min (Al-Sudais) and 125 min (Alafasy)
murattal baselines. Way2Quran lists all 114 surahs for both. Ahmed
Diban's Way2Quran Ḥafṣ set was rejected: surahs 2–4 are missing there
and Yā-Sīn runs at murattal tempo (17.6 min), so it is neither complete
nor ḥadr on that host; Mishary Alafasy's ḥadr mushaf exists on Islamway
but its files could not be extracted verifiably (Cloudflare challenge),
so it was not added rather than guessed.

Behaviour by mode:

- **Per-ayah (Alafasy, Al-Husary):** the highlight follows the audio
  ayah-by-ayah, previous/next ayah and tap-to-play seek the audio,
  repeat-ayah works.
- **Per-surah (Al-Sudais, both ḥadr reciters):**
  play/pause/seek/repeat-surah work on the single file. No per-ayah files
  could be verified for these reciters (the Quran.com API lists relative
  paths that do not resolve on the audio mirrors, and IslamicNetwork has
  no Sudais/Basati/Salama editions — all spellings probed), so tapping an
  ayah only moves the reading position and the repeat-ayah button is
  disabled with an explanation. No URL was invented to fake the feature.
  Saud Al-Shuraim was upgraded to per-ayah once his IslamicNetwork
  edition (`ar.saoodshuraym`, 64 kbps, global ayah numbering) was
  verified, so he now has sync highlight and repeat-ayah like Alafasy
  and Al-Husary.

Desktop note: the Tauri CSP originally restricted `media-src 'self' blob:
data:`, which silently blocked *all* streamed HTTPS audio in the desktop
app (downloaded audio still worked via `blob:`). `src-tauri/tauri.conf.json`
now allows `media-src … https:`, matching `connect-src`/`img-src`.

Audio is **streamed, never bundled**. The explicit "Download surah"
button caches that surah's files in Cache Storage
(`sahib-quran-audio-v1`) for offline listening; playback checks the cache
first. Nothing is downloaded automatically, and a failed stream shows a
non-blocking error with Retry — the text reader is unaffected.

Audio redistribution rights for these recordings have **not** been
established; streaming from the origin host (as above) is the intended
use, consistent with the existing adhan-audio caution.

## Tajweed guide examples

The colour guide bundles one short Alafasy clip per rule (17 clips,
568 KB total, 64 kbps mono, silence-trimmed) under
`assets/quran/tajweed/`, generated by `tools/build-tajweed-examples.mjs`.
Each clip is the complete example ayah containing a prominent instance
of the rule; the guide highlights that segment in the text. Fully
offline. Regenerate with `node tools/build-tajweed-examples.mjs`
(requires network + ffmpeg at build time only).

## Offline behaviour

- Text, Tajweed colours, font, guide clips, preferences and reading
  position: fully offline (bundled files + local storage).
- Recitation audio: needs the network unless that surah was downloaded
  with the explicit button; downloaded surahs play offline afterwards.
  (Full-Mushaf audio for six reciters would be multiple GB and cannot be
  bundled; download-on-demand into local cache is the self-sustained
  model — nothing streams unless the user asks, and nothing is fetched
  from third parties for reading.)

## Self-hosting the recitation audio

GitHub cannot host these files in git (100 MB per-file hard limit,
>1 GB repos discouraged; LFS free tier is 1 GB). Release assets allow
2 GB per file but would mean redistributing third-party recordings,
whose rights are not established — so audio stays out of the repo:

- `node tools/download-quran-audio.mjs [reciterId ...]` downloads
  complete sets into `audio-library/{reciterId}/` (gitignored):
  per-ayah `{SSSAAA}.mp3` or per-surah `{NNN}.mp3`, at library bitrates.
- Playback lookup order: `audio-library/{id}/` (dev/self-host tree),
  then `assets/audio/{id}/` (bundled at build time — copy a reciter
  there before building for a fully offline installer), then the
  per-surah Cache Storage download, then streaming.
- To serve publicly instead: put the `audio-library/` tree on any
  static host (your own server, Cloudflare R2's free 10 GB, Backblaze
  B2) or attach per-reciter packs to a GitHub Release — and confirm
  redistribution rights first. For a remote base, set
  `window.SAHIB_AUDIO_BASE` in `js/config.js`; `_probeLocal`
  (`js/views/quran.js`) then probes `{base}/{reciterId}/{file}` after
  the local trees and before streaming.
- Guided setup: `tools/wizard-cloudflare-r2.sh` walks through enabling
  R2, creating public buckets, minting an API token, uploading with
  rclone, optionally mirroring the library books
  (`tools/download-books.mjs` → `books-library/`, also gitignored) and
  repointing `BOOKS_BASE_PATH`.
- **Storage budget (hard cap 9 GB):** measured sizes — audio library
  6.65 GB (Sudais trimmed 192k→64k via `tools/reencode-audio.mjs`:
  1698 MB → 606 MB) + books 0.77 GB (67 PDFs, HEAD-measured) ≈ **7.4 GB
  total**, inside R2's 10 GB free tier with headroom. The downloader
  refuses to grow `audio-library/` + `books-library/` past the cap
  (`SAHIB_BUDGET_GB`, default 9). If you re-encode after uploading,
  re-run the upload (`rclone copy` replaces changed files). Books
  origin: the private `Nobodyssssy/sahib-assets` repo behind the
  `sahib-proxy` Worker (direct GitHub raw URLs 404 unauthenticated, so
  the mirror script downloads through the proxy).

## Regenerating the dataset

```sh
node tools/build-quran-data.mjs          # rewrite js/quran-data.js
node tools/build-quran-data.mjs --check  # verify the bundle is in sync
```

Requires network access to `api.quran.com` at build time only.
