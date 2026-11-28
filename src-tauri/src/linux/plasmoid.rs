//! Snapshot file for the Plasma widget, written from the Rust scheduler loop.
use crate::{widget_state, DesktopState};
use std::fs;
use tauri::Manager;

/// Writes the plasmoid snapshot when it changes (plus a 60 s heartbeat). Atomic: temp file then rename.
pub fn publish(app: &tauri::AppHandle, now: i64, last_key: &mut String, last_write: &mut i64) {
    let state = app.state::<DesktopState>();
    let progress = *state.adhkar_progress.lock().unwrap();
    let (value, key) = {
        let d = state.disk.lock().unwrap();
        widget_state::build(now, &d.schedule, progress, d.prefs.widget_show_seconds)
    };
    if key == *last_key && now - *last_write < 60_000 {
        return;
    }
    let Ok(dir) = app.path().data_dir().map(|p| p.join("sahib")) else {
        return;
    };
    let write = || -> std::io::Result<()> {
        fs::create_dir_all(&dir)?;
        let tmp = dir.join("widget-state.json.tmp");
        fs::write(&tmp, serde_json::to_vec(&value)?)?;
        fs::rename(tmp, dir.join("widget-state.json"))
    };
    match write() {
        Ok(()) => {
            *last_key = key;
            *last_write = now;
        }
        Err(e) => {
            *last_write = now;
            eprintln!("[widget-state] {e}");
        }
    }
}
