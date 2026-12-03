//! Small floating tasbih / adhkar windows (`float.html`). They only display and send actions; the main
//! window owns the counts (`js/float-host.js`).
use tauri::{Manager, WebviewUrl, WebviewWindowBuilder};

pub fn label(kind: &str) -> Option<&'static str> {
    match kind {
        "tasbih" => Some("float-tasbih"),
        "adhkar" => Some("float-adhkar"),
        _ => None,
    }
}

/// Opens the window, or raises it if it is already open. Do not call from the main thread.
pub fn open(app: &tauri::AppHandle, kind: &str) -> Result<(), String> {
    let label = label(kind).ok_or("Unknown floating window")?;
    if let Some(window) = app.get_webview_window(label) {
        let _ = window.show();
        let _ = window.set_focus();
        return Ok(());
    }
    let title = if kind == "tasbih" { "Sahib · Tasbih" } else { "Sahib · Adhkar" };
    WebviewWindowBuilder::new(app, label, WebviewUrl::App("float.html".into()))
        .title(title)
        .inner_size(320.0, 440.0)
        .min_inner_size(220.0, 260.0)
        .build()
        .map(|_| ())
        .map_err(|e| e.to_string())
}
