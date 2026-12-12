# Linux icon set

Built by `python3 tools/build-linux-brand.py` (Pillow + `rsvg-convert`).

- `logo.png`: the owner's logo (arch, crescent, mosque mark, "SAHIB") with the "v2.0" line removed. Source artwork, not used by the app at runtime.
- `emblem.png`: the arch, crescent and mark cut out of that logo with a transparent background (no text). The app icons are built from it.
- `icon-{16..512}.png`, `sahib.svg`: rounded dark tile (lilac border) with the emblem. `sahib-small.svg` is the same file. `icons/app-64.png` (title bar) is `icon-64.png`.
- `tray-{16,20,24,32,48,64}.png`: system tray icons, **monochrome white**, the design of the owner's tray reference (mihrab arch, crescent, the word صَب with a fatha, not a damma). They are `tray-mask.png` (traced from the reference sheet, damma replaced) scaled down. `tray-lilac-*.png` is the same in lilac `#9D84C8` (not used); `tray.svg` wraps the white 256 px version.
- Installed by `packaging/arch/PKGBUILD` into hicolor; the tray uses `tray-*.png` (`candidate_tray_image` in `src-tauri/src/lib.rs`, Linux only). Windows keeps `branding/sahib-0.2.4`.
