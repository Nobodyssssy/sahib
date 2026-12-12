# Handoff: Sahib Linux port, Plasma widget click does not open the prayer panel

Paste this whole file to Claude Code, started in `/mnt/Z/Project/Sahib-Linux`.

## Goal (original brief, short)
Port Sahib (Tauri v2 desktop, vanilla HTML/CSS/JS frontend in `js/`, Rust shell in `src-tauri/`) from Windows to Linux and integrate it with KDE Plasma 6 (Wayland, NVIDIA proprietary driver, WebKitGTK) on CachyOS. Work only on branch `codex/linux-tauri` (from `codex/windows-tauri`). NEVER touch `main`. Do not change Windows behaviour. Offline-first, zero telemetry. Adhan/notifications must fire from the Rust scheduler, not the WebView.

Rules from the owner: ask before sudo, before any write outside the repo, before pushing; never force-push; keep builds local (the bundled recordings have reserved rights, never upload binaries); verify with real command output, never claim untested things; minimal diffs; no new frontend frameworks; no heavy builds without need (the owner's PC froze twice during long compiles, likely an NVIDIA driver issue, so use `CARGO_BUILD_JOBS=4 nice -n 19 ionice -c3`).

## What is DONE and verified (branch is pushed to origin, last commit `976dea4`)
- Date-keyed adhkar counters, reset works with a hidden window; DST tests (Europe/Zurich).
- Countdown never shows 00:00 before the prayer (`js/prayer.js formatCountdownDisplay`, `src-tauri/src/countdown.rs`).
- Linux build: Windows-only modules gated, `taskbar_stub.rs` / `widget_watch_stub.rs`, `tauri.linux.conf.json`, `npm run desktop:build:linux`, `WEBKIT_DISABLE_DMABUF_RENDERER=1` baked in `main.rs`.
- Tray, single-instance, D-Bus notifications and adhan audio fired by the Rust scheduler with no window (scripts `tools/qa/linux-tray-check.sh`, `linux-instance-check.sh`).
- Discrete alerts (approaching / entered / elapsed) on Linux only (`planDiscreteAlerts` in `js/prayer.js`).
- Approximate location from IP on Linux (WebKitGTK geolocation does not work): `requestIpLocation`. Owner confirmed it works.
- Settings > Diagnostics tab, Linux-only desktop settings tab, Linux tray menu.
- Plasma 6 widget `packaging/plasma/org.sahib.nextprayer` (QML + `logic.js`), reads `~/.local/share/sahib/widget-state.json` written by the Rust scheduler (`src-tauri/src/widget_state.rs`). Owner confirmed the panel text works ("Isha 01:27:30"). Options: show seconds (pref `widgetShowSeconds`), panel text style config.
- Arch package: `packaging/arch/PKGBUILD` (`cd packaging/arch && CARGO_BUILD_JOBS=4 nice -n 19 ionice -c3 makepkg -f --nodeps`, ~8 min), installed with `sudo pacman -U`.
- Tests: `node --test tests/unit/*.mjs` 51/51, `cargo test --locked --no-default-features --features brand-preview` 38/38, `npm run verify` clean. All logged in `DEV_STATE.md`; Linux-only vs shared list in `docs/LINUX-ONLY-NOTES.md`.

## THE OPEN PROBLEM
Owner wants: clicking the Plasma panel widget opens the SAME prayer panel the Windows 11 version shows when you click its taskbar widget (header "Next prayer", hero with prayer name + countdown, six prayer cards strip, "Today's practice", "Dhikr / reading timer", footer buttons Open Sahib / Full timetable / Settings). From it the user can open the main Sahib app. A reference screenshot of the Win11 panel exists at `/mnt/Z/Backups/download/Downloads/Sahib Prayer Widget at Twilight.png`.

What happens: the widget click still opens the MAIN APP, or a broken fragment, instead of the panel. Details:
1. Running `sahib-desktop --widget` in a terminal DOES show the correct panel (owner sent a screenshot: dark rounded panel, correct layout, no titlebar, ~380x555 px).
2. Clicking the Plasma widget (QML `togglePanel()` runs `sahib-desktop --widget >/dev/null 2>&1 &` through `P5Support.DataSource` engine `"executable"`) opened the main app on one run, and on a later run a broken render on the SECOND monitor: only the 6-card prayer strip and a small countdown chip (the compact layout), transparent background, no header/hero. Latest package (commit `976dea4`) reportedly "not working", exact symptom not yet captured.
3. The installed widget file `/usr/share/plasma/plasmoids/org.sahib.nextprayer/contents/ui/main.qml` is current (contains `togglePanel`), but `plasmashell` (started before the install) may still run the old QML. The owner was told to run `kquitapp6 plasmashell && kstart plasmashell`; unknown if done.

## How it is wired (read these)
- `src-tauri/src/lib.rs`: `toggle_panel()` (Linux panel toggle), single-instance callback (`--widget` arg forwarded by `tauri-plugin-single-instance` over D-Bus to the running instance), `ensure_widget_windows`, `apply_widget` (now a no-op off Windows), `build_extra_widget`, `desktop_hide_widget`, `on_window_event` (`Focused(false)` collapse is now `cfg(windows)` only), startup forces `widget_visible=false` off Windows.
- The panel is `desktop-widget.html` + `js/desktop-widget.js`, in the Tauri window labelled `widget` (config in `src-tauri/tauri.conf.json`: 348x178, transparent, no decorations, alwaysOnTop, `create:false` but the setup loop builds it hidden at startup). The page picks its layout from `state.widgetExpanded` and `state.view?.effectiveMode || prefs.widgetMode` (`widget_payload`, `desktop_widget_state`).
- `desktop_widget_action` (`toggle`/`collapse`) and `fit()` in the JS call `desktop_widget_size`, which previously triggered Windows taskbar placement code.

## Suspects, in order
1. Plasmoid process environment: the command run from plasmashell may lack/alter `WAYLAND_DISPLAY`, `DBUS_SESSION_BUS_ADDRESS`, `XDG_RUNTIME_DIR`, `PATH` (is `sahib-desktop` found?), or run as a second NEW instance that fails to forward args and opens the main window instead. Reproduce by running the exact command from a non-terminal context, e.g. `systemd-run --user`, or log to a file: change the QML command to `sahib-desktop --widget >>/tmp/sahib-widget.log 2>&1 &` and read it.
2. `--widget` handling when it is the FIRST instance: `panel_only` in `setup` skips `show_main`, then `toggle_panel`. If the single-instance D-Bus forward fails, the second process becomes a full instance.
3. KWin gives no focus/wrong output to a window launched from the plasmoid; the transparent undecorated panel then renders partially. Wayland ignores `set_position`/`center()`, so the panel opens wherever KWin puts it (owner has 2 monitors; clicking the widget on the primary monitor opened it on the second). A KWin window rule on title "Sahib · Next prayer" is the supported way to pin it; another option is a titled opaque window.
4. The page layout depends on `state.view` (set by Windows-only `apply_rich_widget`); on Linux `view.expanded` is set in `toggle_panel` but `effective_mode`, `height` etc. stay defaults, so CSS may pick a compact/taskbar layout. Verify with the real values (`desktop_widget_state`).
5. Stale plasmashell QML (see 3 above).

## Constraints for the fix
- Do not change Windows behaviour (use `cfg(windows)` / `isLinuxDesktopUA()`); note any shared-code change in `docs/LINUX-ONLY-NOTES.md`.
- I (the previous agent) could not see the owner's screens and my screenshots of the session returned nothing usable; get evidence from logs, `eprintln!` in a debug build, `kdotool`/`qdbus6 org.kde.KWin` window lists, or ask the owner for a screenshot of only the panel window.
- Debug build recipe: `node tools/prepare-desktop.mjs && cd src-tauri && CARGO_BUILD_JOBS=4 nice -n 19 cargo build --locked --no-default-features --features brand-preview,desktop-qa,tauri/custom-protocol` (cargo does NOT refresh `dist/`; always run `prepare-desktop.mjs` first). `tools/qa/linux-panel-check.sh [binary]` starts an isolated instance (own `XDG_DATA_HOME`, own D-Bus session) and fires `--widget` at it; extend it to print window geometry/state.
- Session env for a graphical test from an agent shell: `XDG_RUNTIME_DIR=/run/user/1000 WAYLAND_DISPLAY=wayland-1 DBUS_SESSION_BUS_ADDRESS=unix:path=/run/user/1000/bus`.
- Commit conventionally, update `DEV_STATE.md`, ask before `git push` and before installing the package (`sudo pacman -U ...`).

## Still left after this bug
- Owner-visible polish: the location label in the panel is truncated ("Zurich, Switzerland (approximate…"); the card strip highlights tomorrow's Fajr after Isha (same as Win11).
- Not verified at all: autostart file creation, close-button-to-tray click, tray menu clicks, Settings > Diagnostics and alert rows rendering in the app, the Windows build and tests (no Windows machine here; the `#[cfg(windows)]` on the `Focused(false)` `if` statement is Linux-compiled only), the Linux CI workflow `.github/workflows/linux-ci.yml` (never run).
- Win11 follow-ups are listed in `docs/LINUX-ONLY-NOTES.md` ("To do for the Win11 version later").
