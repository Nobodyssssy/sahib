# Sahib Next Prayer (Plasma 6 panel widget)

Shows the next prayer and its countdown in a panel, with a small coloured dot while a prayer is approaching or has just begun. Click opens Sahib. Hovering shows today's morning and evening adhkar progress.

It reads `~/.local/share/sahib/widget-state.json` (honours `XDG_DATA_HOME`), which the Sahib desktop app rewrites when the next prayer, phase or adhkar progress changes, and at least every 60 seconds. If the file is older than 150 seconds the widget shows "Not running". Nothing is sent anywhere; it is a local file.

## Install (per user)

    kpackagetool6 --type Plasma/Applet --install packaging/plasma/org.sahib.nextprayer
    # update later with --upgrade, remove with --remove org.sahib.nextprayer

Then right-click the panel, Add Widgets, search "Sahib". Clicking the widget runs `sahib-desktop`, so the app must be on `PATH` (the PKGBUILD in M7 installs it there).

Wayland ignores always-on-top and positioning, so this is a panel widget, not a floating window.
