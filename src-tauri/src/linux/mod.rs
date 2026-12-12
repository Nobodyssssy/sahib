//! Linux desktop integration. Everything here is compiled only off Windows; `lib.rs` calls into it at the
//! few points where the platforms differ (prayer panel, Plasma widget snapshot, tray menu entry).
//!
//! - `panel`: the prayer panel window (`desktop-widget.html`) opened by the Plasma widget and the tray.
//! - `float`: floating tasbih / adhkar windows.
//! - `palette`: the KDE colour scheme for the "Desktop" theme.
//! - `kwin`: asks KWin to raise and place the panel (no activation token comes with `--widget`).
//! - `plasmoid`: writes `~/.local/share/sahib/widget-state.json` for the Plasma widget.
//! - `taskbar_stub`, `widget_watch_stub`: stand-ins for the Windows taskbar and widget watcher modules.
#[cfg(target_os = "linux")]
pub mod kwin;
pub mod float;
pub mod palette;
pub mod panel;
#[cfg(target_os = "linux")]
pub mod plasmoid;
#[cfg(target_os = "linux")]
pub mod unload;
