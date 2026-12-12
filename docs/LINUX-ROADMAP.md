# Sahib Linux roadmap (to do later)

Items the owner asked to defer. Update in place; delete when shipped.

## Adkar audio (hidden for now, 2026-12-12)
Both the session and the floating window designs (owner mock-ups) include audio. Not built yet: neither window shows any audio control.
- Session: docked audio player (playback speed, auto-advance to the next supplication, elapsed time).
- Floating window: header audio toggle, slim footer with scrubber / pause and remaining-time estimate.
- Needs a source of recordings per supplication and its rights/provenance (see `docs/DISTRIBUTION-READINESS.md`); nothing is bundled today for adhkar.

## Adkar session quick actions
- `Highlight` and `Add Note` on a supplication (needs a notes store and backup/export support). `Copy`, `View virtue` and `Details` are done.
- Translation line (the adhkar data has no English translation field yet).

## Other tabs from the design pack (`design.txt`)
All tabs of the design pack are done: 99 Names, Adkar (list, session, floating window), Tasbih, Home, Prayer, Hijri, Quran, Practice, Settings, Library and the Reader.

## Practice extras (not built)
A day-streak counter and a history and statistics page (the app keeps per-day entries, so both are possible), a one-tap 'Remind me' on milestones.

## Quran extras (not built; the app has no data for them)
Translation, transliteration, tafsir and word-by-word panels, personal notes on an ayah, reading history. They need a licensed, bundled dataset first.

## Hijri extras (not built)
Yearly view, user-added events, +/-1 day calibration, moon sighting and astronomical data (needs a verified source), and an optional sync of tracked fasts with the Practice tab.

## Tasbih extras (not built)
Sound click, voice readout, fullscreen mode, speed (bpm), hadith card, per-preset persistent progress (switching a preset still restarts the live count; the daily log keeps the totals).

## Library / Reader "audio reader" (off for now, 2026-12-12)
Text-to-speech or recorded narration of a book, read aloud page by page. The mock-ups show it as an "Audio book" action in the book inspector, an "Audio reader" button in the reader toolbar, an audio companion widget (voice, speed, play) and read-along highlight with auto-scroll. None of it is built and none of it is shown. Named "audio reader" on purpose, so it is never confused with Quran recitation (the Quran tab's reciters). It needs either a speech engine that works offline on Linux or recordings tied to specific books and pages, and for recordings their rights and provenance (see `docs/DISTRIBUTION-READINESS.md`).
