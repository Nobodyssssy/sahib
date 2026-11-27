#!/bin/bash
# Linux tray check: starts Sahib with no window (startMinimized) in an isolated data dir and
# verifies that the Rust scheduler fires a D-Bus notification and plays audio on its own.
# Run `node tools/prepare-desktop.mjs` first: cargo embeds dist/ and does not refresh it.
# Needs a binary built with the desktop-qa feature (it lets the seeded alerts survive the WebView schedule sync):
#   cd src-tauri && cargo build --release --locked --no-default-features --features brand-preview,desktop-qa
# Usage: tools/qa/linux-tray-check.sh [path-to-sahib-desktop]   (needs a graphical session)
set -u
BIN="${1:-$(dirname "$0")/../../src-tauri/target/release/sahib-desktop}"
: "${XDG_RUNTIME_DIR:=/run/user/$(id -u)}"
export XDG_RUNTIME_DIR DBUS_SESSION_BUS_ADDRESS="${DBUS_SESSION_BUS_ADDRESS:-unix:path=$XDG_RUNTIME_DIR/bus}"
export WAYLAND_DISPLAY="${WAYLAND_DISPLAY:-wayland-1}"
WORK="$(mktemp -d)"
export XDG_DATA_HOME="$WORK/data" SAHIB_QA_KEEP_SCHEDULE=1
mkdir -p "$XDG_DATA_HOME/com.sahib.companion"
python3 - "$XDG_DATA_HOME/com.sahib.companion/desktop-state.json" <<'PY'
import json, sys, time
now = int(time.time() * 1000)
json.dump({
  "prefs": {"startMinimized": True, "closeToTray": True},
  "schedule": {"alerts": [
    {"id": "t-approach", "at": now + 20000, "title": "Sahib test: approaching", "body": "notification, no sound", "sound": "off", "volume": 0.0, "notify": True},
    {"id": "t-entered", "at": now + 32000, "title": "Sahib test: entered", "body": "adhan while no window exists", "sound": "azhar", "volume": 0.1, "notify": True}],
    "prayers": [{"name": "Asr", "nameAr": "العصر", "at": now + 120000, "clock": "15:30"}], "leadMinutes": 10, "location": "", "language": "en", "theme": {}, "validUntil": now + 3 * 86400000, "widgetDays": []},
  "fired": {}, "timer": {"seconds": 0, "deadline": 0, "repeat": False, "focus": False, "finished": False}}, open(sys.argv[1], "w"))
PY
dbus-monitor "interface='org.freedesktop.Notifications',member='Notify'" > "$WORK/dbus.txt" 2>&1 &
MON=$!
"$BIN" > "$WORK/app.log" 2>&1 &
APP=$!
STREAM=none
for i in $(seq 1 60); do
  sleep 1
  if pw-dump 2>/dev/null | python3 -c "
import json,sys
for o in json.load(sys.stdin):
    p=o.get('info',{}).get('props',{})
    if 'sahib-desktop' in str(p.get('application.name')) + str(p.get('node.name')) and p.get('media.class')=='Stream/Output/Audio': sys.exit(0)
sys.exit(1)"; then STREAM="seen at t=${i}s"; break; fi
done
sleep 2
echo "plasmoid snapshot (widget-state.json):"; cat "$XDG_DATA_HOME/sahib/widget-state.json" 2>&1; echo
ALIVE=no; kill -0 "$APP" 2>/dev/null && ALIVE=yes
kill "$APP" "$MON" 2>/dev/null
echo "app alive: $ALIVE"
echo "audio stream from sahib-desktop: $STREAM"
echo "notifications received on D-Bus:"; grep -E 'string "Sahib test' "$WORK/dbus.txt" | sort -u
echo "app log tail:"; tail -8 "$WORK/app.log"
[ -n "${KEEP:-}" ] && echo "kept $WORK" || rm -rf "$WORK"
