#!/bin/bash
# Starts the app (separate data dir), asks it to open the prayer panel, keeps it open
# for $HOLD seconds (so a screenshot can be taken from the real session), then quits. Usage: HOLD=20 linux-panel-check.sh [binary]
export XDG_RUNTIME_DIR=/run/user/1000 WAYLAND_DISPLAY=wayland-1
export XDG_DATA_HOME="$(mktemp -d)"
mkdir -p "$XDG_DATA_HOME/com.sahib.companion"
cp ~/.local/share/com.sahib.companion/desktop-state.json "$XDG_DATA_HOME/com.sahib.companion/"
export BIN="${1:-/mnt/Z/Project/Sahib-Linux/src-tauri/target/debug/sahib-desktop}" HOLD="${HOLD:-0}"
dbus-run-session -- bash -c '
"$BIN" > "$XDG_DATA_HOME/app.log" 2>&1 &
APP=$!
sleep 9
timeout 20 "$BIN" --widget > /dev/null 2>&1
sleep 6
sleep "${HOLD:-0}"
kill $APP
'
rm -rf "$XDG_DATA_HOME"
