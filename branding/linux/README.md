# Linux icon set

Dark tile (`#1d2420`), white Sahib mark, green arch (`#4cc38a`), to sit with the other app icons in the Plasma dock.

- `sahib.svg`: full mark (arch, صاحب, rule), used from 48 px up. The word is the existing `branding/sahib-0.2.4/sahib-mark.svg` paths.
- `sahib-small.svg`: arch + ص (glyph outline from the bundled Amiri Bold, OFL), used for 16-32 px and the tray.
- PNGs are rendered with `rsvg-convert -w N -h N <svg> -o icon-N.png` (tray-N.png from `sahib-small.svg`).

Installed by `packaging/arch/PKGBUILD` into hicolor; the tray uses `tray-*.png` (`candidate_tray_image` in `src-tauri/src/lib.rs`, Linux only). Windows keeps `branding/sahib-0.2.4`.
