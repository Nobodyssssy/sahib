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
| NVIDIA/Wayland blank-window fix: `WEBKIT_DMABUF_RENDERER_FORCE_SHM=1` (shared-memory buffers). Replaces `WEBKIT_DISABLE_DMABUF_RENDERER=1`, whose fallback renderer painted only damaged regions into the transparent panel window (only the ticking countdown showed). A variable set by the user wins (**Linux only**) | `src-tauri/src/main.rs`, `packaging/arch/sahib.desktop` | n/a |
| QA scripts for hidden-window tray, notification, adhan and single-instance | `tools/qa/linux-tray-check.sh`, `tools/qa/linux-instance-check.sh`, `desktop-qa` env `SAHIB_QA_KEEP_SCHEDULE` | n/a |

| Plasma 6 panel widget "Sahib Next Prayer" (**Linux only**) | `packaging/plasma/org.sahib.nextprayer/` | n/a |
| Plasmoid snapshot file `~/.local/share/sahib/widget-state.json` written by the Rust scheduler; `widget_state.rs`, command `desktop_adhkar_progress`, `Schedule.lead_minutes` (**Linux write only**; the new `leadMinutes` field and command exist on Windows but nothing uses them there) | `src-tauri/src/widget_state.rs`, `lib.rs`, `scheduler.rs`, `js/desktop.js` | Not written on Windows |
| UI says "Linux" instead of "Windows" in the desktop settings tab and toasts (**Shared file, Linux-only text**) | `js/desktop.js` | Unchanged on Windows |

| Arch package `packaging/arch/PKGBUILD` + `sahib.desktop` (pacman-native, system WebKitGTK, installs the plasmoid too) (**Linux only**) | `packaging/arch/` | n/a (Windows uses the NSIS installer) |
| Linux CI job on ubuntu-22.04: unit tests, `npm run verify`, cargo test, clippy, deb/AppImage build, no artifact upload (**Linux only**) | `.github/workflows/linux-ci.yml` | `windows-preview.yml` untouched |
| Settings > Diagnostics tab (day key vs last reset, next reset, visibility, notification permission, audio, schedule, prayer times cached/live, storage, version) and `store.nextResetAt` (**Shared**, works on every platform) | `js/settings.js`, `js/store.js`, `index.html` | Appears on Windows too once merged; not run there |

| Approximate location from the public IP (ipwho.is, then ipapi.co) when the user presses "Use my location", labelled "(approximate, from IP)" (**Linux only**; WebKitGTK has no working geolocation here) | `requestIpLocation` in `js/prayer.js` | Windows keeps GPS |
| Linux desktop settings tab: start at login, start in tray, close to tray, how to add the Plasma widget, test notification (**Linux only**); the Windows taskbar/floating-widget options are not shown | `linuxSettings` in `js/desktop.js` | Windows keeps its tab |
| Linux tray menu: Open Sahib, Stop audio, Quit (**Linux only**) | `make_menu` in `lib.rs` | Windows menu unchanged |
| Prayer panel on Linux: `sahib-desktop --widget` (Plasma widget click, tray menu "Prayer panel") toggles the same panel window Windows shows from its taskbar widget (timetable, daily practice, timer, Open Sahib); it is a normal window because Wayland ignores positioning (**Linux only** entry point; panel code is shared) | `toggle_panel` in `lib.rs`, `desktop-widget.html` | Windows uses the taskbar widget |
| Prayer panel raised and placed by KWin: `--widget` comes with no XDG activation token, so KWin mapped the panel under the active window. A short-lived KWin script (D-Bus via `gdbus`) activates it and puts it on the monitor under the cursor, below a top panel or above a bottom one. The panel window fits its content height; close, Escape, Open Sahib, Settings, Full timetable and Daily practice hide it (`apply_widget` hides widget windows when `widget_visible` is false). Debug/QA builds accept `SAHIB_PANEL_OUTPUT=<output>` to pin the panel to a monitor in tests (**Linux only**, `cfg(not(windows))` / `target_os = "linux"`) | `src-tauri/src/kwin_panel.rs`, `toggle_panel`, `apply_widget`, `desktop_widget_size`, `desktop_widget_action`, `desktop_show_main` in `lib.rs` | Unchanged; `desktop_show_main` only gained a `window` argument, unused on Windows |
| Plasma widget settings: panel text style (name + countdown / name + time / both / countdown only) and "Show seconds" (app setting, also read by the panel) | `contents/config/`, `configGeneral.qml`, `linuxSettings` | n/a |
| Plasma widget is Awqat Salaat style: compact name + countdown, "Now", then elapsed "+m:ss" for 10 min, popup with the day's prayer times, hijri date, adhkar progress bars, middle-click opens Sahib | `packaging/plasma/` | n/a |

## To do for the Win11 version later
- Port the discrete alerts (approaching / entered / elapsed) to the native Windows widget and drop its amber recolor and blink (`native_widget.rs`, `widget_warning_minutes`, `widget_blink`).
- Decide whether Windows keeps the lead chime or uses the optional approach tone.
- Run the Windows suite (`npm run desktop:test`, `desktop:acceptance`) against the shared changes marked **Shared** above, then build and smoke-test the installer.
- Optional: a Windows equivalent of the Plasma widget (the Windows taskbar widget already exists; it does not read `widget-state.json`).
