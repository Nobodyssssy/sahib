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

| Plasma 6 panel widget "Sahib Next Prayer" (**Linux only**) | `packaging/plasma/org.sahib.nextprayer/` | n/a |
| Plasmoid snapshot file `~/.local/share/sahib/widget-state.json` written by the Rust scheduler; `widget_state.rs`, command `desktop_adhkar_progress`, `Schedule.lead_minutes` (**Linux write only**; the new `leadMinutes` field and command exist on Windows but nothing uses them there) | `src-tauri/src/widget_state.rs`, `lib.rs`, `scheduler.rs`, `js/desktop.js` | Not written on Windows |
| UI says "Linux" instead of "Windows" in the desktop settings tab and toasts (**Shared file, Linux-only text**) | `js/desktop.js` | Unchanged on Windows |

| Arch package `packaging/arch/PKGBUILD` + `sahib.desktop` (pacman-native, system WebKitGTK, installs the plasmoid too) (**Linux only**) | `packaging/arch/` | n/a (Windows uses the NSIS installer) |
| Linux CI job on ubuntu-22.04: unit tests, `npm run verify`, cargo test, clippy, deb/AppImage build, no artifact upload (**Linux only**) | `.github/workflows/linux-ci.yml` | `windows-preview.yml` untouched |
| Settings > Diagnostics tab (day key vs last reset, next reset, visibility, notification permission, audio, schedule, prayer times cached/live, storage, version) and `store.nextResetAt` (**Shared**, works on every platform) | `js/settings.js`, `js/store.js`, `index.html` | Appears on Windows too once merged; not run there |

| No automatic location in the Linux app: Use GPS buttons hidden, city search only (**Linux only**) | `js/prayer.js`, `js/desktop.js`, `css/desktop.css` | Windows keeps GPS |

## To do for the Win11 version later
- Port the discrete alerts (approaching / entered / elapsed) to the native Windows widget and drop its amber recolor and blink (`native_widget.rs`, `widget_warning_minutes`, `widget_blink`).
- Decide whether Windows keeps the lead chime or uses the optional approach tone.
- Run the Windows suite (`npm run desktop:test`, `desktop:acceptance`) against the shared changes marked **Shared** above, then build and smoke-test the installer.
- Optional: a Windows equivalent of the Plasma widget (the Windows taskbar widget already exists; it does not read `widget-state.json`).
