//! Small floating tasbih / adhkar windows (`float.html`). They only display and send actions; the main
//! window owns the counts (`js/float-host.js`).
use tauri::{Emitter, Manager, WebviewUrl, WebviewWindowBuilder};

pub fn label(kind: &str) -> Option<&'static str> {
    match kind {
        "tasbih" => Some("float-tasbih"),
        "adhkar" => Some("float-adhkar"),
        _ => None,
    }
}

/// `adhkar:sabah` / `adhkar:masaa` (the widgets' Morning / Evening buttons) open the adhkar window on that session.
pub fn split(kind: &str) -> (&str, Option<&'static str>) {
    match kind {
        "adhkar:sabah" => ("adhkar", Some("sabah")),
        "adhkar:masaa" => ("adhkar", Some("masaa")),
        _ => (kind, None),
    }
}

/// `--float=tasbih`, `--float=adhkar:masaa`, ... from the Plasma widget (forwarded by single-instance).
pub fn from_args<S: AsRef<str>>(app: &tauri::AppHandle, args: &[S]) -> bool {
    let Some(kind) = args.iter().find_map(|a| a.as_ref().strip_prefix("--float=").map(str::to_owned)) else {
        return false;
    };
    let handle = app.clone();
    std::thread::spawn(move || {
        if let Err(e) = open(&handle, &kind) {
            eprintln!("[float] {e}");
        }
    });
    true
}

/// Opens the window, or raises it if it is already open. Do not call from the main thread.
pub fn open(app: &tauri::AppHandle, kind: &str) -> Result<(), String> {
    let (kind, category) = split(kind);
    let label = label(kind).ok_or("Unknown floating window")?;
    if let Some(window) = app.get_webview_window(label) {
        // Already open (so the main page is loaded): switch its session.
        if let Some(cat) = category {
            let _ = app.emit_to("main", "sahib:float-category", cat);
        }
        let _ = window.show();
        let _ = window.set_focus();
        return Ok(());
    }
    // The main page owns the counts: load it (hidden) if it was unloaded to save memory.
    #[cfg(target_os = "linux")]
    super::unload::ensure_loaded(app);
    let title = if kind == "tasbih" { "Sahib · Tasbih" } else { "Sahib · Adhkar" };
    WebviewWindowBuilder::new(app, label, WebviewUrl::App(match category {
        // A new window asks for its session with its first message (the main page may still be loading).
        Some(cat) => format!("float.html?cat={cat}").into(),
        None => "float.html".into(),
    }))
        .title(title)
        .inner_size(320.0, 440.0)
        .min_inner_size(220.0, 260.0)
        // The page draws its own bar (drag, keep on top, minimise, close), like the main window.
        .decorations(false)
        .build()
        .map(|_| ())
        .map_err(|e| e.to_string())
}
