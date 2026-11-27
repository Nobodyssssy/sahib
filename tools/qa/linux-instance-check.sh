#!/bin/bash
# Linux tray check 2: tray icon registers (StatusNotifierItem) and a second launch defers to the first.
# Usage: tools/qa/linux-instance-check.sh [path-to-sahib-desktop]   (needs a graphical session)
set -u
BIN="${1:-$(dirname "$0")/../../src-tauri/target/release/sahib-desktop}"
: "${XDG_RUNTIME_DIR:=/run/user/$(id -u)}"
export XDG_RUNTIME_DIR DBUS_SESSION_BUS_ADDRESS="${DBUS_SESSION_BUS_ADDRESS:-unix:path=$XDG_RUNTIME_DIR/bus}"
export WAYLAND_DISPLAY="${WAYLAND_DISPLAY:-wayland-1}"
WORK="$(mktemp -d)"; export XDG_DATA_HOME="$WORK/data"; mkdir -p "$XDG_DATA_HOME"
items() { busctl --user get-property org.kde.StatusNotifierWatcher /StatusNotifierWatcher org.kde.StatusNotifierWatcher RegisteredStatusNotifierItems 2>&1; }
BEFORE=$(items | grep -o '"[^"]*"' | wc -l)
"$BIN" > /dev/null 2>&1 &
FIRST=$!
sleep 6
AFTER=$(items | grep -o '"[^"]*"' | wc -l)
echo "tray items registered: before=$BEFORE after=$AFTER"
timeout 15 "$BIN" > /dev/null 2>&1; echo "second instance exit code: $?"
kill -0 "$FIRST" 2>/dev/null && echo "first instance still running: yes" || echo "first instance still running: no"
echo "sahib-desktop processes: $(pgrep -c -x sahib-desktop)"
kill "$FIRST" 2>/dev/null; rm -rf "$WORK"
