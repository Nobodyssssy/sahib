# Linux-only additions (not yet in the Windows 11 version)

Branch `codex/linux-tauri`. Everything below was built for Linux first. Items marked **Shared** also change code the Windows build runs; items marked **Linux only** do not. Porting any of this to Windows 11 is a later task.

| Item | Where | Status on Windows |
|---|---|---|
| Date-keyed Adhkar counters, reset no longer needs a visible window (**Shared**) | `js/store.js`, `js/db.js`, `js/app.js` | Applies to Windows too (fixes the same bug); not run on Windows yet |
| Countdown never shows 00:00 early, `m:ss` / seconds / "Now" (**Shared**) | `js/prayer.js`, `js/prayer-widget.js`, `src-tauri/src/countdown.rs`, `native_widget.rs` | Applies to Windows too; Rust change in `native_widget.rs` not compiled on Windows yet |
| Discrete alerts: approaching, entered, optional elapsed reminder (**Linux only**) | `planDiscreteAlerts` in `js/prayer.js`, hook in `js/desktop.js`, two new rows in `js/settings.js`, new prefs `approachTone` and `elapsedMinutes` | Windows keeps the old lead chime, amber recolor and blink in `native_widget.rs` |
| Linux build, deb and AppImage targets (**Linux only**) | `src-tauri/tauri.linux.conf.json`, `npm run desktop:build:linux` | n/a |
| Non-Windows stand-ins for the taskbar and widget watcher (**Linux only**) | `src-tauri/src/taskbar_stub.rs`, `widget_watch_stub.rs`, `hwnd_of()` in `lib.rs` | Windows still uses `taskbar.rs` and `widget_watch.rs` |
| Linux time-zone signature (**Linux only**) | `scheduler.rs` | Windows keeps `GetTimeZoneInformation` |
| NVIDIA/Wayland blank-window fix `WEBKIT_DISABLE_DMABUF_RENDERER=1` (**Linux only**) | `src-tauri/src/main.rs` | n/a |
| QA scripts for hidden-window tray, notification, adhan and single-instance | `tools/qa/linux-tray-check.sh`, `tools/qa/linux-instance-check.sh`, `desktop-qa` env `SAHIB_QA_KEEP_SCHEDULE` | n/a |

Later milestones (plasmoid, PKGBUILD, CI, diagnostics page) will be added to this list as they land.
