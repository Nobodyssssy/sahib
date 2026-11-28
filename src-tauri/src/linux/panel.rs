//! The prayer panel on Linux: the same `desktop-widget.html` page Windows opens from its taskbar widget,
//! in the "widget" window, shown as a plain undecorated window.
use crate::{
    desktop_hide_widget, emit_state, ensure_widget_windows, is_widget, DesktopPrefs, DesktopState,
};
use std::sync::atomic::Ordering;
use tauri::Manager;

/// Linux: the same prayer panel Windows opens from its taskbar widget (desktop-widget.html), shown as a
/// normal window. Opened by the Plasma widget (`sahib-desktop --widget`) and the tray menu; a second call hides it.
pub fn toggle(app: &tauri::AppHandle) {
    let state = app.state::<DesktopState>();
    let showing = app
        .get_webview_window("widget")
        .is_some_and(|w| w.is_visible().unwrap_or(false));
    if showing {
        let _ = desktop_hide_widget(app.clone());
        return;
    }
    let prefs = {
        let mut d = state.disk.lock().unwrap();
        // In memory only: the panel must not reappear by itself at the next start.
        d.prefs.widget_visible = true;
        d.prefs.widget_mode = "floating".into();
        d.prefs.clone()
    };
    state.widget_expanded.store(true, Ordering::Relaxed);
    state
        .widget_views
        .lock()
        .unwrap()
        .entry("widget".into())
        .or_default()
        .expanded = true;
    // The page reports its content height (desktop_widget_size); reuse it so the panel opens at its size.
    let height = state
        .widget_views
        .lock()
        .unwrap()
        .get("widget")
        .map(|v| v.height)
        .filter(|h| *h >= 140.0)
        .unwrap_or(560.0);
    let handle = app.clone();
    std::thread::spawn(move || {
        ensure_widget_windows(&handle, &prefs);
        let ui = handle.clone();
        let _ = handle.run_on_main_thread(move || {
            emit_state(&ui);
            if let Some(w) = ui.get_webview_window("widget") {
                let _ = w.set_size(tauri::LogicalSize::new(400.0, height));
                let _ = w.center();
                let _ = w.show();
                let _ = w.unminimize();
                let _ = w.set_focus();
                // Wayland ignores set_position/set_focus; on Plasma, KWin raises and places the panel.
                #[cfg(target_os = "linux")]
                super::kwin::present(&ui);
            }
        });
    });
}

/// `apply_widget` on Linux: there is no taskbar card to place, only hide the panel when it is switched off.
pub fn sync_visibility(app: &tauri::AppHandle, p: &DesktopPrefs) {
    if !p.widget_visible {
        for (label, w) in app.webview_windows() {
            if is_widget(&label) {
                let _ = w.hide();
            }
        }
    }
}

/// Fits the window to the content height the page measured, so no transparent strip catches clicks.
pub fn fit(window: &tauri::WebviewWindow, height: f64) {
    let _ = window.set_size(tauri::LogicalSize::new(400.0, height));
}

/// Linux has no compact taskbar card to collapse to: Escape ("collapse") and the shortcuts into the app
/// (settings, practice, timetable) close the panel instead.
pub fn closes_on(action: &str, expanded: bool, label: &str) -> bool {
    !expanded && label == "widget" && action != "toggle"
}

#[cfg(test)]
mod tests {
    #[test]
    fn collapse_and_shortcuts_close_the_panel_toggle_does_not() {
        assert!(super::closes_on("collapse", false, "widget"));
        assert!(super::closes_on("settings", false, "widget"));
        assert!(!super::closes_on("toggle", false, "widget"));
        assert!(!super::closes_on("refresh", true, "widget"));
        assert!(!super::closes_on("collapse", false, "widget-1"));
    }
}
