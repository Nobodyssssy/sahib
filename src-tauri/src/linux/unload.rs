//! Linux memory: unload the hidden main page, like the Windows build does on close-to-tray.
//!
//! A hidden WebKit page costs ~200 MB. When the main window has been hidden for `IDLE` and nothing needs
//! the page (no floating window, whose counts live in it; no Adhan/timer audio; the page itself refuses
//! while a session, reader, form or its own audio is open), the page saves its counters and view
//! (`sahib:prepare-unload` in js/desktop.js) and the window is destroyed. Rust keeps the alerts, timer,
//! tray and the Plasma widget file running on their own.
//!
//! The page also computes the prayer schedule, so while it is unloaded it is loaded hidden every 6 hours
//! and after a clock or time-zone change ("refreshing"), syncs, and is unloaded again.
use crate::{now_ms, placement, retire_webview, DesktopState};
use std::sync::{
    atomic::{AtomicBool, AtomicU64, Ordering},
    Mutex,
};
use std::time::Duration;
use tauri::{Emitter, Manager};

/// How long the main window stays hidden before its page is unloaded (a quick hide-and-reopen stays instant).
const IDLE: Duration = Duration::from_secs(30);

#[derive(Default)]
pub struct State {
    snapshot: Mutex<Option<serde_json::Value>>,
    pending_action: Mutex<Option<String>>,
    retiring: AtomicBool,
    refreshing: AtomicBool,
    creating: AtomicBool,
    /// Show the window once it is built (a show can arrive while a hidden refresh is being built).
    show_pending: AtomicBool,
    /// Bumped by every schedule/cancel: only the latest pending unload may act.
    generation: AtomicU64,
}

/// Things that need the main page loaded even while it is hidden.
fn busy(app: &tauri::AppHandle) -> bool {
    app.webview_windows().keys().any(|l| l.starts_with("float-"))
        || app.state::<DesktopState>().audio.active.load(Ordering::Relaxed)
}

/// Unload the main page after `IDLE`, unless it is shown again (or something else is scheduled) first.
pub fn schedule(app: &tauri::AppHandle) {
    let state = app.state::<State>();
    let generation = state.generation.fetch_add(1, Ordering::AcqRel) + 1;
    let handle = app.clone();
    std::thread::spawn(move || {
        std::thread::sleep(IDLE);
        if handle.state::<State>().generation.load(Ordering::Acquire) == generation {
            ask_to_unload(&handle);
        }
    });
}

/// The main window is being shown: forget any pending unload.
pub fn cancel(app: &tauri::AppHandle) {
    let state = app.state::<State>();
    state.generation.fetch_add(1, Ordering::AcqRel);
    state.retiring.store(false, Ordering::Release);
}

fn ask_to_unload(app: &tauri::AppHandle) {
    let Some(main) = app.get_webview_window("main") else {
        return;
    };
    if main.is_visible().unwrap_or(true) || busy(app) {
        return;
    }
    app.state::<State>().retiring.store(true, Ordering::Release);
    let _ = main.emit("sahib:prepare-unload", ());
}

/// WebKit's default "web browser" cache model keeps a closed page's web process alive for reuse, so an
/// unloaded page kept its ~120 MB. "Document viewer" frees it (and keeps smaller caches; the app's pages
/// are local). The setting belongs to the shared web context; set it on every window we build.
pub fn lean(window: &tauri::WebviewWindow) {
    let _ = window.with_webview(|webview| {
        use webkit2gtk::{CacheModel, WebContextExt, WebViewExt};
        if let Some(context) = webview.inner().context() {
            context.set_cache_model(CacheModel::DocumentViewer);
        }
    });
}

/// Destroying the window did not end its web process (it kept ~120 MB, measured), so end it explicitly.
/// Only for a page that has already saved its state (or has none worth keeping, like the panel).
fn unload_page(window: &tauri::WebviewWindow) -> tauri::Result<()> {
    let _ = window.with_webview(|webview| {
        use webkit2gtk::WebViewExt;
        webview.inner().terminate_web_process();
    });
    retire_webview(window)
}

/// Builds the main window from its config (hidden). Do not call from the main thread.
fn build_main(app: &tauri::AppHandle) -> tauri::Result<tauri::WebviewWindow> {
    let config = app
        .config()
        .app
        .windows
        .iter()
        .find(|c| c.label == "main")
        .cloned()
        .ok_or(tauri::Error::WindowNotFound)?;
    let h = app.clone();
    tauri::WebviewWindowBuilder::from_config(app, &config)?
        .decorations(false)
        .visible(false)
        .on_navigation(move |url| {
            if url.host_str() == Some("tauri.localhost") || url.scheme() == "tauri" {
                true
            } else {
                if ["http", "https"].contains(&url.scheme()) {
                    use tauri_plugin_opener::OpenerExt;
                    let _ = h.opener().open_url(url.to_string(), None::<&str>);
                }
                false
            }
        })
        .build()
        .inspect(lean)
}

/// Loads the main page if it was unloaded. `show`: bring it up (and run `action` once it is ready);
/// otherwise it loads hidden, as `refreshing` or for a floating window. Returns false if it was loaded.
fn load(app: &tauri::AppHandle, show: bool, refreshing: bool, action: Option<&str>) -> bool {
    if app.get_webview_window("main").is_some() {
        return false;
    }
    let state = app.state::<State>();
    if let Some(action) = action {
        *state.pending_action.lock().unwrap() = Some(action.into());
    }
    if show {
        state.refreshing.store(false, Ordering::Release);
        state.show_pending.store(true, Ordering::Release);
    } else if refreshing {
        state.refreshing.store(true, Ordering::Release);
    }
    if state.creating.swap(true, Ordering::AcqRel) {
        return true; // already being built; a show request is applied when it is ready
    }
    let handle = app.clone();
    let build = move || {
        let result = build_main(&handle);
        handle.state::<State>().creating.store(false, Ordering::Release);
        match result {
            Ok(w) if handle.state::<State>().show_pending.swap(false, Ordering::AcqRel) => {
                let ui = handle.clone();
                let _ = handle.run_on_main_thread(move || {
                    placement::place_main(&ui, &w, false);
                    let _ = w.show();
                    let _ = w.unminimize();
                    let _ = w.set_focus();
                });
            }
            Ok(_) => {}
            Err(e) => eprintln!("[unload] main window: {e}"),
        }
    };
    if std::thread::current().name() == Some("main") {
        std::thread::spawn(build);
    } else {
        build();
    }
    true
}

/// `show_main` on Linux. Returns true when it handled the call (the page was unloaded and is loading).
pub fn open_main(app: &tauri::AppHandle, action: Option<&str>) -> bool {
    cancel(app);
    load(app, true, false, action)
}

/// A floating window needs the page (it owns the counts). Blocks until the window exists if built here.
pub fn ensure_loaded(app: &tauri::AppHandle) {
    cancel(app);
    load(app, false, false, None);
}

/// Every 6 hours and after clock changes: reload the unloaded page hidden so it recomputes the schedule.
pub fn refresh(app: &tauri::AppHandle) {
    load(app, false, true, None);
}

/// `desktop_experiment` on Linux (called by js/desktop.js in the main page).
pub fn command(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    action: &str,
    snapshot: Option<serde_json::Value>,
) -> Result<serde_json::Value, String> {
    if window.label() != "main" {
        return Ok(serde_json::json!({"enabled": false}));
    }
    let state = app.state::<State>();
    match action {
        "ready" => {
            let refreshing = state.refreshing.load(Ordering::Acquire);
            // A refresh keeps the saved view for the next real opening.
            let saved = if refreshing {
                None
            } else {
                state.snapshot.lock().unwrap().take()
            };
            let action = state.pending_action.lock().unwrap().take();
            Ok(serde_json::json!({"enabled": true, "mode": "unload", "refreshing": refreshing, "snapshot": saved, "action": action}))
        }
        "attached" => {
            if !window.is_visible().unwrap_or(true) && !state.refreshing.load(Ordering::Acquire) {
                schedule(&app);
            }
            Ok(serde_json::json!(true))
        }
        // The title bar's "Hide to tray" hides the window from the page, without a close request.
        "hidden" => {
            schedule(&app);
            Ok(serde_json::json!(true))
        }
        "retire" | "refresh-done" => {
            let wanted = if action == "retire" {
                state.retiring.swap(false, Ordering::AcqRel)
            } else {
                state.refreshing.swap(false, Ordering::AcqRel)
            };
            if !wanted || window.is_visible().unwrap_or(true) || busy(&app) {
                return Ok(serde_json::json!(false));
            }
            if let Some(value) = snapshot.filter(|_| action == "retire") {
                if serde_json::to_vec(&value).map_or(0, |b| b.len()) <= 32768 {
                    *state.snapshot.lock().unwrap() = Some(value);
                }
            }
            eprintln!("[unload] main page unloaded ({action}) at {}", now_ms());
            unload_page(&window).map_err(|e| e.to_string())?;
            Ok(serde_json::json!(true))
        }
        _ => Err("Unknown action".into()),
    }
}

/// How long a closed prayer panel stays loaded: repeated clicks reuse the same window (instant, and
/// never a window that is half destroyed, which KWin then placed in the middle of the screen).
const PANEL_IDLE: Duration = Duration::from_secs(180);
static PANEL_GENERATION: AtomicU64 = AtomicU64::new(0);

/// The prayer panel page (~100 MB) is unloaded `PANEL_IDLE` after it was hidden; `panel::toggle` builds
/// it again (or `warm_panel` does, when the pointer reaches the Plasma widget).
pub fn drop_panel(app: &tauri::AppHandle) {
    let generation = PANEL_GENERATION.fetch_add(1, Ordering::AcqRel) + 1;
    let handle = app.clone();
    std::thread::spawn(move || {
        std::thread::sleep(PANEL_IDLE);
        if PANEL_GENERATION.load(Ordering::Acquire) != generation {
            return;
        }
        let h = handle.clone();
        let _ = handle.run_on_main_thread(move || {
            if let Some(w) = h.get_webview_window("widget") {
                if !w.is_visible().unwrap_or(false) && PANEL_GENERATION.load(Ordering::Acquire) == generation {
                    let _ = unload_page(&w);
                }
            }
        });
    });
}

/// The panel is being shown: keep its page.
pub fn keep_panel() {
    PANEL_GENERATION.fetch_add(1, Ordering::AcqRel);
}

/// `--widget-warm`: the pointer is on the Plasma widget; build the panel page hidden now so the click
/// that usually follows shows it at once. Unloaded again by `drop_panel` if no click comes.
pub fn warm_panel(app: &tauri::AppHandle) {
    if app.get_webview_window("widget").is_some() {
        if !app.get_webview_window("widget").is_some_and(|w| w.is_visible().unwrap_or(false)) {
            drop_panel(app); // restart the idle clock
        }
        return;
    }
    let prefs = {
        let mut p = app.state::<DesktopState>().disk.lock().unwrap().prefs.clone();
        p.widget_visible = true; // build it; not saved, nothing is shown
        p
    };
    let handle = app.clone();
    std::thread::spawn(move || {
        crate::ensure_widget_windows(&handle, &prefs);
        drop_panel(&handle);
    });
}
