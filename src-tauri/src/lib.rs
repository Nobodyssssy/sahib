#![cfg_attr(not(feature = "native-widget-experiment"), allow(dead_code))]
mod audio;
#[cfg_attr(not(feature = "native-widget-experiment"), allow(dead_code))]
mod countdown;
#[cfg(not(windows))]
mod linux;
#[cfg(feature = "native-widget-experiment")]
mod experiment;
#[cfg(feature = "native-widget-experiment")]
mod native_accessibility;
#[cfg(feature = "native-widget-experiment")]
mod native_text;
#[cfg(feature = "native-widget-experiment")]
mod native_widget;
mod panel_perf;
mod placement;
mod scheduler;
#[cfg_attr(not(target_os = "linux"), allow(dead_code))]
mod widget_state;
mod session_timer;
#[cfg(windows)]
mod taskbar;
#[cfg(not(windows))]
#[path = "linux/taskbar_stub.rs"]
mod taskbar;
#[cfg(feature = "native-widget-experiment")]
mod taskbar_host;
#[cfg(windows)]
mod widget_watch;
#[cfg(not(windows))]
#[path = "linux/widget_watch_stub.rs"]
mod widget_watch;
use audio::{AudioJob, NativeAudio};
use scheduler::Schedule;
use serde::{Deserialize, Serialize};
use std::{
    collections::HashMap,
    fs,
    path::PathBuf,
    sync::{
        atomic::{AtomicBool, Ordering},
        Mutex,
    },
    time::{Duration, Instant, SystemTime, UNIX_EPOCH},
};
use tauri::{
    menu::{Menu, MenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    Emitter, Manager, WindowEvent,
};
use tauri_plugin_autostart::ManagerExt as AutoExt;
use tauri_plugin_notification::NotificationExt;
use tauri_plugin_opener::OpenerExt;

#[cfg(any(debug_assertions, feature = "desktop-qa"))]
static WIDGET_TEST_TIME: std::sync::atomic::AtomicI64 = std::sync::atomic::AtomicI64::new(0);
fn widget_now_ms() -> i64 {
    #[cfg(any(debug_assertions, feature = "desktop-qa"))]
    {
        let time = WIDGET_TEST_TIME.load(Ordering::Relaxed);
        if time > 0 {
            return time;
        }
    }
    now_ms()
}
fn now_ms() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_millis() as i64
}
#[cfg(feature = "native-widget-experiment")]
fn disk_schedule_ready(app: &tauri::AppHandle) -> bool {
    app.state::<DesktopState>()
        .disk
        .lock()
        .unwrap()
        .schedule
        .valid_until
        > now_ms() + 86400000
        && experiment::environment_current(app)
}
#[derive(Clone, Serialize, Deserialize)]
#[serde(default, rename_all = "camelCase")]
struct DesktopPrefs {
    close_to_tray: bool,
    start_minimized: bool,
    widget_visible: bool,
    widget_always_on_top: bool,
    widget_opacity: f64,
    widget_click_through: bool,
    widget_position: Option<(i32, i32)>,
    widget_mode: String,
    widget_renderer: String,
    widget_theme: String,
    widget_style: String,
    widget_show_seconds: bool,
    timer_sound: String,
    timer_volume: f32,
    widget_monitor: String,
    widget_offset: i32,
    widget_right_offset: i32,
    widget_edge: String,
    widget_reminders: bool,
    widget_warning_minutes: i32,
    widget_blink: bool,
    widget_positions: HashMap<String, f64>,
}
impl Default for DesktopPrefs {
    fn default() -> Self {
        Self {
            close_to_tray: true,
            start_minimized: false,
            widget_visible: false,
            widget_always_on_top: true,
            widget_opacity: 0.96,
            widget_click_through: false,
            widget_position: None,
            widget_mode: "floating".into(),
            widget_renderer: "native".into(),
            widget_theme: "app".into(),
            widget_style: "awqat".into(),
            widget_show_seconds: true,
            timer_sound: "timer-gentle".into(),
            timer_volume: 0.35,
            widget_monitor: "primary".into(),
            widget_offset: 210,
            widget_right_offset: 0,
            widget_edge: "left".into(),
            widget_reminders: true,
            widget_warning_minutes: 10,
            widget_blink: true,
            widget_positions: HashMap::new(),
        }
    }
}
#[derive(Clone, Default, Serialize, Deserialize)]
#[serde(default, rename_all = "camelCase")]
struct DiskState {
    prefs: DesktopPrefs,
    schedule: Schedule,
    fired: HashMap<String, i64>,
    timer: session_timer::SessionTimer,
}
struct DesktopState {
    widget_watch: Mutex<Option<widget_watch::Watch>>,
    widget_worker: Mutex<Option<std::thread::JoinHandle<()>>>,
    scheduler_worker: Mutex<Option<std::thread::JoinHandle<()>>>,
    disk: Mutex<DiskState>,
    file: PathBuf,
    audio: NativeAudio,
    position_dirty: AtomicBool,
    widget_expanded: AtomicBool,
    widget_views: Mutex<HashMap<String, WidgetView>>,
    creating_widgets: AtomicBool,
    timer_popup_pending: AtomicBool,
    widget_diagnostics: Mutex<widget_watch::Diagnostics>,
    adhkar_progress: Mutex<widget_state::Progress>,
}
#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct WidgetView {
    expanded: bool,
    height: f64,
    monitor: String,
    scale: f64,
    bounds: Option<(i32, i32, u32, u32)>,
    bar: Option<(i32, i32, i32, i32)>,
    work: (i32, i32, i32, i32),
    effective_mode: String,
    fallback: bool,
    shell_lifted: bool,
    safe_bounds: Option<(i32, i32)>,
    #[serde(skip)]
    drag: Option<(i32, i32)>,
    #[serde(skip)]
    flags: Option<(bool, bool)>,
    #[serde(skip)]
    floating_position: Option<(i32, i32)>,
}
impl Default for WidgetView {
    fn default() -> Self {
        Self {
            expanded: false,
            height: 420.0,
            monitor: String::new(),
            scale: 1.0,
            bounds: None,
            bar: None,
            work: (0, 0, 0, 0),
            effective_mode: "floating".into(),
            fallback: false,
            shell_lifted: false,
            safe_bounds: None,
            drag: None,
            flags: None,
            floating_position: None,
        }
    }
}
impl DesktopState {
    fn save(&self, disk: &DiskState) -> Result<(), String> {
        let data = serde_json::to_vec(disk).map_err(|e| e.to_string())?;
        let temporary = self.file.with_extension("tmp");
        fs::write(&temporary, data).map_err(|e| e.to_string())?;
        fs::rename(temporary, &self.file).map_err(|e| e.to_string())
    }
}
fn require_main(window: &tauri::WebviewWindow) -> Result<(), String> {
    if window.label() == "main" {
        Ok(())
    } else {
        Err("This action is available only in the main window".into())
    }
}
fn show_main(app: &tauri::AppHandle) {
    #[cfg(feature = "native-widget-experiment")]
    if experiment::mode() != "keep" {
        experiment::open_main(app, true, None);
        return;
    }
    #[cfg(target_os = "linux")]
    if linux::unload::open_main(app, None) {
        return;
    }
    if let Some(w) = app.get_webview_window("main") {
        placement::place_main(app, &w, false);
        let _ = w.show();
        let _ = w.unminimize();
        let _ = w.set_focus();
    }
}
fn emit_state(app: &tauri::AppHandle) {
    let _ = app.emit("sahib:desktop-state", ());
}
fn is_widget(label: &str) -> bool {
    label == "widget" || label.starts_with("widget-")
}
fn build_extra_widget(app: &tauri::AppHandle, label: &str) -> tauri::Result<()> {
    let mut config = app
        .config()
        .app
        .windows
        .iter()
        .find(|w| w.label == "widget")
        .unwrap()
        .clone();
    config.label = label.into();
    let builder = tauri::WebviewWindowBuilder::from_config(app, &config)?;
    #[cfg(any(debug_assertions, feature = "desktop-qa"))]
    let builder = if let Some(dir) = std::env::var_os("SAHIB_TEST_DATA_DIR")
        .filter(|_| app.config().identifier == "com.sahib.companion.qa")
    {
        let builder = builder.data_directory(PathBuf::from(dir).join("webview"));
        if let Ok(port) = std::env::var("SAHIB_TEST_CDP_PORT") {
            builder.additional_browser_args(&format!("--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --remote-debugging-port={port} --enable-logging=stderr"))
        } else {
            builder
        }
    } else {
        builder
    };
    builder
        .on_navigation(|url| url.host_str() == Some("tauri.localhost") || url.scheme() == "tauri")
        .build()?;
    Ok(())
}
// WebView2 creation must run outside synchronous commands / window callbacks.
fn ensure_widget_windows(app: &tauri::AppHandle, p: &DesktopPrefs) {
    if widget_watch::quiescing() {
        return;
    }
    #[cfg(feature = "native-widget-experiment")]
    if native_widget::active(app) {
        native_widget::ensure(app, p);
        return;
    }
    if !p.widget_visible {
        return;
    }
    let state = app.state::<DesktopState>();
    if state.creating_widgets.swap(true, Ordering::AcqRel) {
        return;
    }
    if app.get_webview_window("widget").is_none() {
        if build_extra_widget(app, "widget").is_ok() {
            state
                .widget_diagnostics
                .lock()
                .unwrap()
                .operation("recreate-primary");
        }
    }
    let count = app
        .get_webview_window("widget")
        .and_then(|w| w.available_monitors().ok())
        .map(|m| m.len())
        .unwrap_or(1);
    let count = if p.widget_mode == "taskbar" && p.widget_monitor == "all" {
        count
    } else {
        1
    };
    for i in 1..count {
        let label = format!("widget-{i}");
        if app.get_webview_window(&label).is_none() {
            if let Err(error) = build_extra_widget(app, &label) {
                eprintln!("[widget] {error}");
            }
        }
    }
    state.creating_widgets.store(false, Ordering::Release);
}
fn apply_widget(app: &tauri::AppHandle, p: &DesktopPrefs) {
    if widget_watch::quiescing() {
        return;
    }
    // Windows places the taskbar/floating card here; on Linux the panel is a plain window.
    #[cfg(not(windows))]
    {
        linux::panel::sync_visibility(app, p);
        return;
    }
    #[cfg(windows)]
    #[cfg(feature = "native-widget-experiment")]
    if experiment::mode() != "keep" && !p.widget_visible {
        app.state::<DesktopState>()
            .widget_expanded
            .store(false, Ordering::Relaxed);
        for (label, w) in app.webview_windows() {
            if is_widget(&label) {
                let _ = w.destroy();
            }
        }
        native_widget::apply(app, p);
        return;
    }
    #[cfg(feature = "native-widget-experiment")]
    if native_widget::active(app) {
        native_widget::apply(app, p);
        if app
            .state::<DesktopState>()
            .widget_expanded
            .load(Ordering::Relaxed)
        {
            let mut panel_prefs = p.clone();
            panel_prefs.widget_monitor = app
                .state::<native_widget::State>()
                .panel_monitor
                .lock()
                .unwrap()
                .clone();
            apply_rich_widget(app, &panel_prefs);
        } else {
            native_widget::hide_panel(app);
        }
        return;
    }
    #[cfg(feature = "native-widget-experiment")]
    for (label, w) in app.windows() {
        if label.starts_with("native-widget") {
            let _ = w.destroy();
        }
    }
    apply_rich_widget(app, p);
}
fn apply_rich_widget(app: &tauri::AppHandle, p: &DesktopPrefs) {
    let Some(primary_window) = app.get_webview_window("widget") else {
        return;
    };
    let monitors = primary_window.available_monitors().unwrap_or_default();
    let primary = primary_window.primary_monitor().ok().flatten();
    let mut selected =
        if p.widget_visible && p.widget_mode == "taskbar" && p.widget_monitor == "all" {
            let mut list = monitors.clone();
            list.sort_by_key(|m| {
                if primary
                    .as_ref()
                    .map(|p| p.position() == m.position())
                    .unwrap_or(false)
                {
                    0
                } else {
                    1
                }
            });
            list
        } else {
            monitors
                .iter()
                .find(|m| m.name().map(|n| n == &p.widget_monitor).unwrap_or(false))
                .cloned()
                .or(primary)
                .into_iter()
                .collect()
        };
    if selected.is_empty() {
        selected = monitors.into_iter().take(1).collect();
    }
    let labels: Vec<String> = (0..selected.len())
        .map(|i| {
            if i == 0 {
                "widget".into()
            } else {
                format!("widget-{i}")
            }
        })
        .collect();
    let state = app.state::<DesktopState>();
    for (label, w) in app.webview_windows() {
        if is_widget(&label) && !labels.contains(&label) && label != "widget" {
            let _ = w.destroy();
            state.widget_views.lock().unwrap().remove(&label);
        }
    }
    for (i, m) in selected.iter().enumerate() {
        let label = &labels[i];
        let Some(w) = app.get_webview_window(label) else {
            continue;
        };
        let mut view = state
            .widget_views
            .lock()
            .unwrap()
            .entry(label.clone())
            .or_default()
            .clone();
        if label == "widget" {
            view.expanded = state.widget_expanded.load(Ordering::Relaxed);
        }
        let old_presentation = (
            view.monitor.clone(),
            view.scale,
            view.effective_mode.clone(),
        );
        let pos = m.position();
        let size = m.size();
        let scale = m.scale_factor();
        let work = m.work_area();
        let area = (
            work.position.x,
            work.position.y,
            work.position.x + work.size.width as i32,
            work.position.y + work.size.height as i32,
        );
        let monitor = (
            pos.x,
            pos.y,
            pos.x + size.width as i32,
            pos.y + size.height as i32,
        );
        let bar = taskbar::bounds(monitor);
        if p.widget_mode == "taskbar"
            && bar.is_none()
            && view.bar.is_some()
            && taskbar::vertical_bounds(monitor).is_none()
        {
            if w.is_visible().unwrap_or(false) {
                let _ = w.hide();
                state.widget_diagnostics.lock().unwrap().operation("hide");
            }
            if let Some(handle) = hwnd_of(&w) {
                state.widget_diagnostics.lock().unwrap().record(
                    &state.file,
                    label,
                    "taskbar-rebuilding",
                    widget_watch::observe(handle),
                    &view,
                    "wait-for-shell",
                );
            }
            continue;
        }
        let width = (240.0 * scale).round() as i32;
        let safe = bar.map(|b| taskbar::safe_edges(b, scale));
        let docked = p.widget_mode == "taskbar"
            && safe
                .map(|(left, right, _)| right - left >= width)
                .unwrap_or(false);
        view.monitor = m.name().cloned().unwrap_or_default();
        view.scale = scale;
        view.work = area;
        view.bar = bar;
        view.safe_bounds = safe.map(|(left, right, _)| (left, right));
        view.fallback = p.widget_mode == "taskbar" && !docked;
        view.effective_mode = if docked { "taskbar" } else { "floating" }.into();
        let mut target = if docked {
            let b = bar.unwrap();
            let (left, right, _) = safe.unwrap();
            let offset = (if p.widget_edge == "right" {
                p.widget_right_offset
            } else {
                p.widget_offset
            } as f64
                * scale)
                .round() as i32;
            let x = match p.widget_edge.as_str() {
                "right" => right - width - offset,
                "manual" => {
                    b.0 + (p
                        .widget_positions
                        .get(&view.monitor)
                        .copied()
                        .unwrap_or(p.widget_offset as f64)
                        * scale)
                        .round() as i32
                }
                _ => b.0 + offset,
            }
            .clamp(left, right - width);
            #[cfg(feature = "native-widget-experiment")]
            let x = if view.expanded && native_widget::active(app) {
                app.state::<native_widget::State>().views.lock().unwrap().values()
                    .find(|v| v.monitor == view.monitor).map(|v| v.bounds.0).unwrap_or(x)
            } else { x };
            if view.expanded {
                taskbar::panel_rect(area, bar, x, scale, view.height)
            } else {
                (x, b.1, width as u32, (b.3 - b.1).max(1) as u32)
            }
        } else {
            let requested = taskbar::panel_rect(
                area,
                None,
                area.2 - (390.0 * scale) as i32,
                scale,
                view.height,
            );
            let (x, y) = view
                .floating_position
                .or(p.widget_position)
                .filter(|(x, y)| {
                    *x >= area.0
                        && *y >= area.1
                        && *x + requested.2 as i32 <= area.2
                        && *y + requested.3 as i32 <= area.3
                })
                .unwrap_or((requested.0, requested.1));
            (x, y, requested.2, requested.3)
        };
        let shell_active = taskbar::shell_interaction();
        if docked && !view.expanded && shell_active && view.shell_lifted {
            target = taskbar::shell_safe_position(target, area, scale);
        } else {
            view.shell_lifted = false;
        }
        view.bounds = Some(target);
        let flags = (
            docked || p.widget_always_on_top,
            !docked && p.widget_click_through,
        );
        if view.flags != Some(flags) {
            let _ = w.set_always_on_top(flags.0);
            let _ = w.set_ignore_cursor_events(flags.1);
            view.flags = Some(flags);
        }
        state
            .widget_views
            .lock()
            .unwrap()
            .insert(label.clone(), view.clone());
        if old_presentation
            != (
                view.monitor.clone(),
                view.scale,
                view.effective_mode.clone(),
            )
        {
            let _ = app.emit_to(label, "sahib:desktop-state", ());
        }
        let fullscreen =
            docked && taskbar::fullscreen(monitor, hwnd_of(&w).unwrap_or(0));
        let auto_hidden = docked
            && !view.expanded
            && bar
                .map(|b| b.3.min(monitor.3) - b.1.max(monitor.1) < (8.0 * scale) as i32)
                .unwrap_or(false);
        if !p.widget_visible || fullscreen || auto_hidden {
            let reason = if !p.widget_visible {
                "user-hidden"
            } else if fullscreen {
                "fullscreen"
            } else {
                "taskbar-auto-hide"
            };
            if w.is_visible().unwrap_or(false) {
                let _ = w.hide();
                state.widget_diagnostics.lock().unwrap().operation("hide");
            }
            if let Some(handle) = hwnd_of(&w) {
                state.widget_diagnostics.lock().unwrap().record(
                    &state.file,
                    label,
                    reason,
                    widget_watch::observe(handle),
                    &view,
                    "suppressed",
                );
            }
            continue;
        }
        let size = tauri::PhysicalSize::new(target.2, target.3);
        if w.inner_size().ok() != Some(size) {
            let _ = w.set_size(size);
            state.widget_diagnostics.lock().unwrap().operation("resize");
        }
        let pos = tauri::PhysicalPosition::new(target.0, target.1);
        if w.outer_position().ok() != Some(pos) {
            let _ = w.set_position(pos);
            state.widget_diagnostics.lock().unwrap().operation("move");
        }
        if !w.is_visible().unwrap_or(false) {
            let _ = w.show();
            state.widget_diagnostics.lock().unwrap().operation("show");
        }
        if let Some(handle) = hwnd_of(&w) {
                        let observation = widget_watch::observe(handle);
            let reason = if observation.cloaked != 0 {
                "virtual-desktop-cloaked"
            } else if observation.covered_by_taskbar {
                "taskbar-covered"
            } else if flags.0 && !observation.topmost {
                "topmost-lost"
            } else {
                "normal"
            };
            let repair = flags.0
                && observation.valid
                && observation.visible
                && observation.cloaked == 0
                && (observation.covered_by_taskbar || !observation.topmost);
            state.widget_diagnostics.lock().unwrap().record(
                &state.file,
                label,
                reason,
                observation,
                &view,
                if repair { "repair-order" } else { "observe" },
            );
            if repair {
                let success = widget_watch::recover_order(handle);
                if docked
                    && !view.expanded
                    && shell_active
                    && widget_watch::observe(handle).covered_by_taskbar
                {
                    target = taskbar::shell_safe_position(target, area, scale);
                    let _ = w.set_position(tauri::PhysicalPosition::new(target.0, target.1));
                    view.bounds = Some(target);
                    view.shell_lifted = true;
                    state
                        .widget_views
                        .lock()
                        .unwrap()
                        .insert(label.clone(), view.clone());
                }
                let mut diagnostics = state.widget_diagnostics.lock().unwrap();
                diagnostics.operation(if success { "raise" } else { "raise-failed" });
                diagnostics.record(
                    &state.file,
                    label,
                    "after-repair",
                    widget_watch::observe(handle),
                    &view,
                    if success { "no-activate" } else { "failed" },
                );
            }
        }
    }
}

fn position_widget(app: &tauri::AppHandle, p: &DesktopPrefs) {
    if widget_watch::quiescing() {
        return;
    }
    if let Some(w) = app.get_webview_window("widget") {
        let monitors = w.available_monitors().unwrap_or_default();
        let valid = p.widget_position.filter(|(x, y)| {
            monitors.iter().any(|m| {
                let pos = m.position();
                let size = m.size();
                *x >= pos.x
                    && *y >= pos.y
                    && *x + 160 < pos.x + size.width as i32
                    && *y + 80 < pos.y + size.height as i32
            })
        });
        if let Some((x, y)) = valid {
            let _ = w.set_position(tauri::PhysicalPosition::new(x, y));
        } else if let Ok(Some(m)) = w.primary_monitor() {
            let scale = m.scale_factor();
            let pos = m.position();
            let size = m.size();
            let _ = w.set_position(tauri::PhysicalPosition::new(
                pos.x + size.width as i32 - (380.0 * scale) as i32,
                pos.y + (50.0 * scale) as i32,
            ));
        }
    }
}

#[cfg(feature = "brand-preview")]
fn candidate_tray_image(app: &tauri::AppHandle) -> tauri::Result<tauri::image::Image<'static>> {
    let size = (16.
        * app
            .primary_monitor()
            .ok()
            .flatten()
            .map(|m| m.scale_factor())
            .unwrap_or(1.))
    .round() as u32;
    #[cfg(windows)]
    let bytes: &[u8] = match size {
        0..=16 => include_bytes!("../../branding/sahib-0.2.4/tray-16.png"),
        17..=20 => include_bytes!("../../branding/sahib-0.2.4/tray-20.png"),
        21..=24 => include_bytes!("../../branding/sahib-0.2.4/tray-24.png"),
        25..=32 => include_bytes!("../../branding/sahib-0.2.4/tray-32.png"),
        _ => include_bytes!("../../branding/sahib-0.2.4/tray-48.png"),
    };
    // Linux: the dark-tile icon set that matches the Plasma dock (branding/linux).
    #[cfg(not(windows))]
    let bytes: &[u8] = match size {
        0..=16 => include_bytes!("../../branding/linux/tray-16.png"),
        17..=20 => include_bytes!("../../branding/linux/tray-20.png"),
        21..=24 => include_bytes!("../../branding/linux/tray-24.png"),
        25..=32 => include_bytes!("../../branding/linux/tray-32.png"),
        _ => include_bytes!("../../branding/linux/tray-48.png"),
    };
    tauri::image::Image::from_bytes(bytes)
}

fn handle_menu(app: &tauri::AppHandle, id: &str) {
    match id {
        "show" => show_main(app),
        #[cfg(not(windows))]
        "panel" => linux::panel::toggle(app),
        #[cfg(not(windows))]
        "float-tasbih" | "float-adhkar" => {
            let (handle, kind) = (app.clone(), id.trim_start_matches("float-").to_string());
            std::thread::spawn(move || {
                if let Err(e) = linux::float::open(&handle, &kind) {
                    eprintln!("[float] {e}");
                }
            });
        }
        "focus-widget" => {
            #[cfg(feature = "native-widget-experiment")]
            if native_widget::active(app) {
                native_widget::focus(app);
            }
            if let Some(w) = app.get_webview_window("widget") {
                let _ = w.set_focus();
            }
        }
        "quit" => app.exit(0),
        "stop" => desktop_stop_audio(app.clone()),
        "widget" | "unlock" => {
            let state = app.state::<DesktopState>();
            let mut d = state.disk.lock().unwrap();
            if id == "unlock" {
                d.prefs.widget_click_through = false;
                d.prefs.widget_visible = true;
            } else {
                d.prefs.widget_visible = !d.prefs.widget_visible;
            }
            let p = d.prefs.clone();
            let _ = state.save(&d);
            drop(d);
            let handle = app.clone();
            std::thread::spawn(move || {
                ensure_widget_windows(&handle, &p);
                let ui = handle.clone();
                let _ = handle.run_on_main_thread(move || {
                    apply_widget(&ui, &p);
                    emit_state(&ui);
                });
            });
        }
        _ => {}
    }
}

fn make_menu(app: &tauri::AppHandle, ar: bool) -> tauri::Result<Menu<tauri::Wry>> {
    let text = |en, arabic| if ar { arabic } else { en };
    let show = MenuItem::with_id(
        app,
        "show",
        text("Open Sahib", "فتح صاحب"),
        true,
        None::<&str>,
    )?;
    let widget = MenuItem::with_id(
        app,
        "widget",
        text("Show / hide prayer widget", "إظهار / إخفاء أداة الصلاة"),
        true,
        None::<&str>,
    )?;
    let unlock = MenuItem::with_id(
        app,
        "unlock",
        text("Restore widget clicks", "إعادة تفاعل الأداة"),
        true,
        None::<&str>,
    )?;
    let stop = MenuItem::with_id(
        app,
        "stop",
        text("Stop audio", "إيقاف الصوت"),
        true,
        None::<&str>,
    )?;
    let quit = MenuItem::with_id(
        app,
        "quit",
        text("Quit Sahib", "إنهاء صاحب"),
        true,
        None::<&str>,
    )?;
    let focus = MenuItem::with_id(
        app,
        "focus-widget",
        text("Focus prayer widget", "الانتقال إلى أداة الصلاة"),
        true,
        None::<&str>,
    )?;
    // The taskbar widget exists on Windows only; Linux gets the prayer panel window instead.
    #[cfg(windows)]
    return Menu::with_items(app, &[&show, &widget, &focus, &unlock, &stop, &quit]);
    #[cfg(not(windows))]
    {
        let _ = (&widget, &focus, &unlock);
        let panel = MenuItem::with_id(app, "panel", text("Prayer panel", "لوحة الصلاة"), true, None::<&str>)?;
        let tasbih = MenuItem::with_id(app, "float-tasbih", text("Floating tasbih", "تسبيح عائم"), true, None::<&str>)?;
        let adhkar = MenuItem::with_id(app, "float-adhkar", text("Floating adhkar", "أذكار عائمة"), true, None::<&str>)?;
        Menu::with_items(app, &[&show, &panel, &tasbih, &adhkar, &stop, &quit])
    }
}
fn play(app: &tauri::AppHandle, id: &str, volume: f32) -> Result<(), String> {
    if !volume.is_finite() || !(0.0..=1.0).contains(&volume) {
        return Err("Invalid volume".into());
    }
    let state = app.state::<DesktopState>();
    let job = match id {
        "off" => return Ok(()),
        "chime" => AudioJob::Chime(volume),
        "timer-gentle" | "timer-bell" | "timer-wood" | "timer-beep" => {
            AudioJob::Timer(id.into(), volume)
        }
        "local-standard" | "local-fajr" | "local-timer" => {
            let name = if id == "local-fajr" {
                "fajr.bin"
            } else if id == "local-timer" {
                "timer.bin"
            } else {
                "standard.bin"
            };
            let file = state.file.parent().unwrap().join("audio").join(name);
            let bytes = fs::read(file)
                .map_err(|_| "Import the local recording again in Alerts".to_string())?;
            AudioJob::Play(bytes, volume)
        }
        _ => {
            let file = audio::recording_path(id).ok_or("Unknown recording")?;
            let asset = app
                .asset_resolver()
                .get(file.into())
                .ok_or("Bundled recording unavailable")?;
            AudioJob::Play(asset.bytes, volume)
        }
    };
    state.audio.sender.send(job).map_err(|e| e.to_string())
}
#[tauri::command]
fn desktop_state(app: tauri::AppHandle) -> Result<serde_json::Value, String> {
    let state = app.state::<DesktopState>();
    let d = state.disk.lock().map_err(|e| e.to_string())?.clone();
    let widget_bounds = app.get_webview_window("widget").and_then(|w| {
        let pos = w.outer_position().ok()?;
        let size = w.inner_size().ok()?;
        Some((pos.x, pos.y, size.width, size.height))
    });
    let taskbar_bounds = taskbar::bounds((i32::MIN, i32::MIN, i32::MAX, i32::MAX));
    let diagnostic_snapshot =
        serde_json::to_value(&*state.widget_diagnostics.lock().unwrap()).unwrap();
    let view_snapshot = state.widget_views.lock().unwrap().clone();
    #[cfg(not(feature = "native-widget-experiment"))]
    let native_views = serde_json::Value::Null;
    #[cfg(feature = "native-widget-experiment")]
    let native_views =
        serde_json::to_value(&*app.state::<native_widget::State>().views.lock().unwrap()).unwrap();
    let widget_windows:Vec<_>=app.webview_windows().into_iter().filter(|(label,_)|is_widget(label)).map(|(label,w)|serde_json::json!({"label":label,"visible":w.is_visible().unwrap_or(false),"position":w.outer_position().ok(),"size":w.inner_size().ok(),"scale":w.scale_factor().ok()})).collect();
    Ok(
        serde_json::json!({"panelTiming":panel_perf::snapshot(),"nativeAvailable":cfg!(feature = "native-widget-experiment"),"nativeWidgetViews":native_views,"widgetDiagnostics":diagnostic_snapshot,"widgetLogPath":state.file.parent().unwrap().join("widget-diagnostics.jsonl"),"widgetWindows":widget_windows,"widgetViews":view_snapshot,"widgetBounds":widget_bounds,"taskbarBounds":taskbar_bounds,"timer":d.timer,"prefs":d.prefs,"schedule":d.schedule,"now":now_ms(),"autostart":app.autolaunch().is_enabled().unwrap_or(false),"audioPlaying":state.audio.active.load(Ordering::Relaxed),"audioError":*state.audio.error.lock().unwrap(),"notificationPermission":app.notification().permission_state().ok(),"widgetExpanded":state.widget_expanded.load(Ordering::Relaxed),"systemLight":taskbar::system_light(),"monitors":app.available_monitors().unwrap_or_default().iter().filter_map(|m|m.name().cloned()).collect::<Vec<_>>()}),
    )
}
#[tauri::command]
fn desktop_sync_schedule(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    schedule: Schedule,
) -> Result<(), String> {
    require_main(&window)?;
    scheduler::validate(&schedule, now_ms())?;
    // QA builds only: let tools/qa/linux-tray-check.sh keep its seeded alerts.
    #[cfg(feature = "desktop-qa")]
    if std::env::var_os("SAHIB_QA_KEEP_SCHEDULE").is_some() {
        return Ok(());
    }
    let state = app.state::<DesktopState>();
    let mut d = state.disk.lock().map_err(|e| e.to_string())?;
    let language_changed = d.schedule.language != schedule.language;
    let ar = schedule.language == "ar";
    d.schedule = schedule;
    state.save(&d)?;
    drop(d);
    if language_changed {
        if let Some(tray) = app.tray_by_id("sahib") {
            if let Ok(menu) = make_menu(&app, ar) {
                let _ = tray.set_menu(Some(menu));
            }
        }
    }
    #[cfg(feature = "native-widget-experiment")]
    experiment::remember_environment(&app);
    emit_state(&app);
    Ok(())
}
#[tauri::command]
async fn desktop_open_float(window: tauri::WebviewWindow, app: tauri::AppHandle, kind: String) -> Result<(), String> {
    // The main window's Float buttons and the prayer panel's Morning / Evening / Tasbih buttons.
    if window.label() != "main" && !is_widget(window.label()) {
        return Err("Local Sahib windows only".into());
    }
    #[cfg(not(windows))]
    {
        linux::float::open(&app, &kind)?;
        // Float chosen from the main window: only the floating window stays on screen. The hidden main
        // window keeps the session and counts (js/float-host.js); the tray or the panel brings it back.
        if window.label() == "main" {
            let _ = window.hide();
        }
        Ok(())
    }
    #[cfg(windows)]
    {
        let _ = (app, kind, window);
        Err("Floating windows are not available on Windows".into())
    }
}
#[tauri::command]
fn desktop_system_palette(window: tauri::WebviewWindow) -> Result<serde_json::Value, String> {
    require_main(&window)?;
    #[cfg(not(windows))]
    return linux::palette::read();
    #[cfg(windows)]
    Err("Desktop colours are available on Linux only".into())
}
#[tauri::command]
fn desktop_float_pin(window: tauri::WebviewWindow, pinned: bool) -> Result<(), String> {
    if !window.label().starts_with("float-") {
        return Err("Only a floating window can be pinned".into());
    }
    #[cfg(target_os = "linux")]
    linux::kwin::keep_above(window.title().map_err(|e| e.to_string())?, pinned);
    #[cfg(not(target_os = "linux"))]
    let _ = pinned;
    Ok(())
}
#[tauri::command]
fn desktop_adhkar_progress(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    morning: (u32, u32),
    evening: (u32, u32),
) -> Result<(), String> {
    require_main(&window)?;
    *app.state::<DesktopState>().adhkar_progress.lock().map_err(|e| e.to_string())? =
        widget_state::Progress { morning, evening, at: widget_now_ms() };
    Ok(())
}
#[tauri::command]
async fn desktop_set_preferences(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    mut prefs: DesktopPrefs,
    autostart: Option<bool>,
) -> Result<(), String> {
    require_main(&window)?;
    if !prefs.widget_opacity.is_finite() {
        return Err("Invalid opacity".into());
    }
    prefs.widget_opacity = prefs.widget_opacity.clamp(0.5, 1.0);
    if !["floating", "taskbar"].contains(&prefs.widget_mode.as_str())
        || ![
            "app",
            "windows",
            "sahib",
            "aura",
            "dracula",
            "catppuccin",
            "rose-pine",
            "tokyo-night",
        ]
        .contains(&prefs.widget_theme.as_str())
        || !["left", "right", "manual"].contains(&prefs.widget_edge.as_str())
        || !["native", "web"].contains(&prefs.widget_renderer.as_str())
        || !["awqat", "landmark", "minimal", "ribbon", "slim", "countdown"]
            .contains(&prefs.widget_style.as_str())
        || prefs.widget_monitor.len() > 200
    {
        return Err("Invalid widget preferences".into());
    }
    prefs.widget_offset = prefs.widget_offset.clamp(0, 4000);
    prefs.widget_right_offset = prefs.widget_right_offset.clamp(0, 4000);
    if prefs.widget_positions.len() > 16
        || prefs
            .widget_positions
            .iter()
            .any(|(name, x)| name.len() > 200 || !x.is_finite() || *x < 0.0 || *x > 100000.0)
    {
        return Err("Invalid widget positions".into());
    }
    prefs.widget_warning_minutes = prefs.widget_warning_minutes.clamp(1, 60);
    if let Some(on) = autostart {
        if on {
            app.autolaunch().enable()
        } else {
            app.autolaunch().disable()
        }
        .map_err(|e| e.to_string())?;
    }
    let state = app.state::<DesktopState>();
    let mut d = state.disk.lock().map_err(|e| e.to_string())?;
    let mode_changed = d.prefs.widget_mode != prefs.widget_mode;
    #[cfg(feature = "native-widget-experiment")]
    let renderer_changed = d.prefs.widget_renderer != prefs.widget_renderer;
    d.prefs = prefs.clone();
    state.save(&d)?;
    drop(d);
    if mode_changed {
        state.widget_expanded.store(false, Ordering::Relaxed);
        if prefs.widget_mode == "floating" {
            position_widget(&app, &prefs);
        }
    }
    ensure_widget_windows(&app, &prefs);
    #[cfg(feature = "native-widget-experiment")]
    if prefs.widget_visible && (mode_changed || renderer_changed) && !native_widget::active(&app) {
        native_widget::resume_compatibility_panel(&app);
    }
    apply_widget(&app, &prefs);
    emit_state(&app);
    Ok(())
}
#[cfg(feature = "native-widget-experiment")]
fn app_panel_ready(app: &tauri::AppHandle) {
    native_widget::panel_loaded(app);
}
#[tauri::command]
fn desktop_panel_phase(
    window: tauri::WebviewWindow,
    id: u64,
    phase: String,
    metrics: serde_json::Value,
) -> Result<(), String> {
    if window.label() != "widget"
        || !["hydratedMs", "paintedMs", "readyMs"].contains(&phase.as_str())
        || metrics.to_string().len() > 4096
    {
        return Err("Invalid panel timing".into());
    }
    #[cfg(feature = "native-widget-experiment")]
    if id == panel_perf::id() && (phase == "readyMs" || phase == "paintedMs") {
        app_panel_ready(window.app_handle());
    }
    panel_perf::frontend(id, &phase, metrics);
    Ok(())
}
#[tauri::command]
fn desktop_widget_state(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
) -> Result<serde_json::Value, String> {
    if !is_widget(window.label()) {
        return Err("Widget only".into());
    }
    widget_payload(&app, window.label())
}
fn widget_payload(app: &tauri::AppHandle, label: &str) -> Result<serde_json::Value, String> {
    let state = app.state::<DesktopState>();
    let now = widget_now_ms();
    let d = state.disk.lock().map_err(|e| e.to_string())?;
    let mut prayers: Vec<_> = d.schedule.prayers.iter().filter(|p| p.at > now).collect();
    prayers.sort_by_key(|p| p.at);
    prayers.truncate(2);
    let days: Vec<_> = d
        .schedule
        .widget_days
        .iter()
        .filter(|d| d.end > now && d.start < now + 2 * 86400000)
        .take(2)
        .collect();
    let mut value = serde_json::json!({"timer":d.timer,"prefs":d.prefs,"schedule":{"prayers":prayers,"widgetDays":days,"language":d.schedule.language,"theme":d.schedule.theme,"location":d.schedule.location,"validUntil":d.schedule.valid_until},"audioPlaying":state.audio.active.load(Ordering::Relaxed)});
    drop(d);
    let mut view = state
        .widget_views
        .lock()
        .unwrap()
        .get(label)
        .cloned()
        .unwrap_or_default();
    if label == "widget" {
        view.expanded = state.widget_expanded.load(Ordering::Relaxed)
    }
    value["presentationNow"] = now.into();
    value["panelOpenId"] = panel_perf::id().into();
    value["widgetExpanded"] = view.expanded.into();
    value["view"] = serde_json::to_value(view).unwrap();
    value["systemLight"] = taskbar::system_light().into();
    {
        // Morning / evening adhkar progress for the panel's practice buttons (same rules as the Plasma widget).
        let progress = *state.adhkar_progress.lock().unwrap();
        let d = state.disk.lock().map_err(|e| e.to_string())?;
        value["adhkar"] = widget_state::build(now, &d.schedule, progress, false).0["adhkar"].take();
    }
    Ok(value)
}
#[tauri::command]
fn desktop_widget_size(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    height: f64,
) -> Result<(), String> {
    if !is_widget(window.label()) || !height.is_finite() {
        return Err("Invalid widget size".into());
    }
    let state = app.state::<DesktopState>();
    let mut views = state.widget_views.lock().unwrap();
    let view = views.entry(window.label().into()).or_default();
    let height = height.clamp(140.0, 900.0);
    if (view.height - height).abs() < 2.0 {
        return Ok(());
    }
    view.height = height;
    drop(views);
    #[cfg(not(windows))]
    linux::panel::fit(&window, height);
    let p = state.disk.lock().unwrap().prefs.clone();
    apply_widget(&app, &p);
    Ok(())
}
#[tauri::command]
fn desktop_widget_drag(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    phase: String,
) -> Result<(), String> {
    if !is_widget(window.label()) {
        return Err("Widget only".into());
    }
    let state = app.state::<DesktopState>();
    let mut views = state.widget_views.lock().unwrap();
    let view = views.get_mut(window.label()).ok_or("Widget not ready")?;
    if view.effective_mode != "taskbar" || view.expanded {
        return Err("Drag the compact taskbar widget".into());
    }
    let bounds = view.bounds.ok_or("No widget bounds")?;
    if phase == "cancel" {
        view.drag = None;
        return Ok(());
    }
    if phase == "start" {
        view.drag = Some((taskbar::cursor_x(), bounds.0));
        return Ok(());
    }
    let (cursor, start) = view.drag.ok_or("Drag not started")?;
    let left = view.bar.ok_or("Taskbar unavailable")?.0;
    let offset = (start + taskbar::cursor_x() - cursor - left) as f64 / view.scale;
    let monitor = view.monitor.clone();
    if phase == "end" {
        view.drag = None;
    }
    let snapshots = views.clone();
    drop(views);
    let mut disk = state.disk.lock().unwrap();
    if disk.prefs.widget_edge != "manual" {
        for v in snapshots.values() {
            if let (Some(b), Some(pos)) = (v.bar, v.bounds) {
                disk.prefs
                    .widget_positions
                    .insert(v.monitor.clone(), (pos.0 - b.0) as f64 / v.scale);
            }
        }
    }
    disk.prefs.widget_edge = "manual".into();
    disk.prefs.widget_positions.insert(monitor, offset.max(0.0));
    let prefs = disk.prefs.clone();
    if phase == "end" {
        state.save(&disk)?;
    }
    drop(disk);
    apply_widget(&app, &prefs);
    if phase == "end" {
        emit_state(&app)
    }
    Ok(())
}
#[tauri::command]
fn desktop_widget_action(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    action: String,
) -> Result<(), String> {
    if !is_widget(window.label()) && window.label() != "main" {
        return Err("Local widget only".into());
    }
    let label = if window.label() == "main" {
        "widget"
    } else {
        window.label()
    };
    let state = app.state::<DesktopState>();
    let mut views = state.widget_views.lock().unwrap();
    let view = views.entry(label.into()).or_default();
    match action.as_str() {
        "toggle" => view.expanded = !view.expanded,
        "collapse" => view.expanded = false,
        "settings" | "practice" | "timetable" => view.expanded = false,
        "refresh" => {}
        _ => return Err("Unknown widget action".into()),
    }
    let expanded = view.expanded;
    if label == "widget" {
        state.widget_expanded.store(expanded, Ordering::Relaxed)
    }
    drop(views);
    if action == "settings" || action == "practice" || action == "timetable" {
        #[cfg(feature = "native-widget-experiment")]
        if experiment::mode() != "keep" {
            experiment::open_main(&app, true, Some(&action));
        } else {
            show_main(&app);
            let _ = app.emit_to("main", "sahib:widget-open", &action);
        }
        #[cfg(not(feature = "native-widget-experiment"))]
        {
            // Linux: an unloaded page gets the action once it has loaded.
            #[cfg(target_os = "linux")]
            let loading = linux::unload::open_main(&app, Some(&action));
            #[cfg(not(target_os = "linux"))]
            let loading = false;
            if !loading {
                show_main(&app);
                let _ = app.emit_to("main", "sahib:widget-open", &action);
            }
        }
    }
    if action == "refresh" {
        #[cfg(feature = "native-widget-experiment")]
        experiment::request_refresh(&app);
        let _ = app.emit_to("main", "sahib:refresh-schedule", ());
    }
    #[cfg(not(windows))]
    if linux::panel::closes_on(&action, expanded, label) {
        return desktop_hide_widget(app);
    }
    let prefs = state.disk.lock().unwrap().prefs.clone();
    apply_widget(&app, &prefs);
    if action == "toggle" && expanded {
        if let Some(w) = app.get_webview_window(label) {
            let _ = w.set_focus();
        }
    }
    emit_state(&app);
    Ok(())
}

#[tauri::command]
fn desktop_show_main(window: tauri::WebviewWindow, app: tauri::AppHandle) {
    show_main(&app);
    // Linux: "Open Sahib" in the prayer panel replaces the panel with the app.
    #[cfg(not(windows))]
    if is_widget(window.label()) {
        let _ = desktop_hide_widget(app);
    }
    #[cfg(windows)]
    let _ = window;
}

#[tauri::command]
fn desktop_timer_audio(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    sound: String,
    volume: f32,
) -> Result<(), String> {
    if !is_widget(window.label()) && window.label() != "main" {
        return Err("Local widget only".into());
    }
    if ![
        "timer-gentle",
        "timer-bell",
        "timer-wood",
        "timer-beep",
        "off",
        "local-timer",
    ]
    .contains(&sound.as_str())
        || !volume.is_finite()
        || !(0.0..=1.0).contains(&volume)
    {
        return Err("Invalid timer audio".into());
    }
    let state = app.state::<DesktopState>();
    let mut disk = state.disk.lock().map_err(|e| e.to_string())?;
    if sound == "local-timer"
        && !state
            .file
            .parent()
            .unwrap()
            .join("audio/timer.bin")
            .exists()
    {
        return Err("Import a timer recording first".into());
    }
    disk.prefs.timer_sound = sound;
    disk.prefs.timer_volume = volume;
    state.save(&disk)?;
    drop(disk);
    emit_state(&app);
    Ok(())
}

#[tauri::command]
fn desktop_timer(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    action: String,
    seconds: Option<u32>,
    repeat: Option<bool>,
    focus: Option<bool>,
) -> Result<(), String> {
    if !is_widget(window.label()) && window.label() != "main" {
        return Err("Local widget only".into());
    }
    let state = app.state::<DesktopState>();
    let mut d = state.disk.lock().map_err(|e| e.to_string())?;
    match action.as_str() {
        "start" => d.timer.start(
            seconds.unwrap_or(300),
            repeat.unwrap_or(false),
            focus.unwrap_or(false),
            now_ms(),
        )?,
        "restart" => d.timer.restart(seconds, repeat, focus, now_ms())?,
        "stop" => d.timer = session_timer::SessionTimer::default(),
        "dismiss" => d.timer.finished = false,
        _ => return Err("Unknown timer action".into()),
    }
    state.save(&d)?;
    drop(d);
    state.timer_popup_pending.store(false, Ordering::Relaxed);
    emit_state(&app);
    Ok(())
}
#[tauri::command]
fn desktop_experiment(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    action: String,
    snapshot: Option<serde_json::Value>,
) -> Result<serde_json::Value, String> {
    #[cfg(feature = "native-widget-experiment")]
    {
        experiment::command(window, app, &action, snapshot)
    }
    #[cfg(all(not(feature = "native-widget-experiment"), target_os = "linux"))]
    {
        linux::unload::command(window, app, &action, snapshot)
    }
    #[cfg(all(not(feature = "native-widget-experiment"), not(target_os = "linux")))]
    {
        let _ = (window, app, action, snapshot);
        Ok(serde_json::json!({"enabled":false}))
    }
}
#[tauri::command]
fn desktop_hide_widget(app: tauri::AppHandle) -> Result<(), String> {
    let state = app.state::<DesktopState>();
    let mut d = state.disk.lock().map_err(|e| e.to_string())?;
    d.prefs.widget_visible = false;
    state.save(&d)?;
    let p = d.prefs.clone();
    drop(d);
    apply_widget(&app, &p);
    emit_state(&app);
    Ok(())
}
#[tauri::command]
fn desktop_stop_audio(app: tauri::AppHandle) {
    let _ = app
        .state::<DesktopState>()
        .audio
        .sender
        .send(AudioJob::Stop);
}

#[tauri::command]
fn desktop_remove_audio(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    kind: String,
) -> Result<(), String> {
    require_main(&window)?;
    let name = match kind.as_str() {
        "standard" => "standard.bin",
        "fajr" => "fajr.bin",
        "timer" => "timer.bin",
        _ => return Err("Invalid audio slot".into()),
    };
    let state = app.state::<DesktopState>();
    let file = state.file.parent().unwrap().join("audio").join(name);
    match fs::remove_file(file) {
        Ok(()) => Ok(()),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(()),
        Err(e) => Err(e.to_string()),
    }
}
#[tauri::command]
fn desktop_test_notification(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
) -> Result<(), String> {
    require_main(&window)?;
    app.notification()
        .builder()
        .title("Sahib · صاحب")
        .body("Prayer notifications are ready · تنبيهات الصلاة جاهزة")
        .show()
        .map_err(|e| e.to_string())
}
#[tauri::command]
fn desktop_preview_audio(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    id: String,
    volume: f32,
) -> Result<(), String> {
    if !is_widget(window.label())
        || !(id.starts_with("timer-") || id == "local-timer" || id == "off")
    {
        require_main(&window)?;
    }
    play(&app, &id, volume)
}
#[tauri::command]
fn desktop_save_audio(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    kind: String,
    encoded: String,
) -> Result<(), String> {
    use base64::Engine;
    if kind != "timer" || !is_widget(window.label()) {
        require_main(&window)?;
    }
    let name = match kind.as_str() {
        "standard" => "standard.bin",
        "fajr" => "fajr.bin",
        "timer" => "timer.bin",
        _ => return Err("Invalid audio slot".into()),
    };
    if encoded.len() > 28 * 1024 * 1024 {
        return Err("Audio exceeds 20 MB".into());
    }
    let bytes = base64::engine::general_purpose::STANDARD
        .decode(encoded)
        .map_err(|_| "Invalid audio encoding")?;
    if bytes.len() > 20 * 1024 * 1024 {
        return Err("Audio exceeds 20 MB".into());
    }
    let _ = rodio::Decoder::try_from(std::io::Cursor::new(bytes.clone()))
        .map_err(|_| "Unsupported audio recording")?;
    let state = app.state::<DesktopState>();
    let dir = state.file.parent().unwrap().join("audio");
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    fs::write(dir.join(name), bytes).map_err(|e| e.to_string())
}
#[tauri::command]
fn desktop_open_url(
    window: tauri::WebviewWindow,
    app: tauri::AppHandle,
    url: String,
) -> Result<(), String> {
    require_main(&window)?;
    let parsed = tauri::Url::parse(&url).map_err(|e| e.to_string())?;
    if !["https", "http"].contains(&parsed.scheme()) || parsed.host_str().is_none() {
        return Err("Only web links can open externally".into());
    }
    app.opener()
        .open_url(url, None::<&str>)
        .map_err(|e| e.to_string())
}

fn start_scheduler(app: tauri::AppHandle) -> std::thread::JoinHandle<()> {
    std::thread::spawn(move || {
        let mut refresh_at = 0;
        #[cfg(feature = "native-widget-experiment")]
        if experiment::mode() != "keep"
            && app.get_webview_window("main").is_none()
            && disk_schedule_ready(&app)
        {
            refresh_at = now_ms() + 6 * 3600000;
        }
        let mut zone = scheduler::zone_signature();
        let mut zone_at = 0;
        let mut clock_tick = Instant::now();
        let mut wall = now_ms();
        let mut last_tooltip = None;
        #[cfg(target_os = "linux")]
        let (mut last_widget_key, mut last_widget_write) = (String::new(), 0i64);
        while !widget_watch::STOPPING.load(Ordering::Acquire) {
            if widget_watch::quiescing() {
                std::thread::sleep(Duration::from_millis(100));
                continue;
            }
            let now = now_ms();
            let drift = (now - wall - clock_tick.elapsed().as_millis() as i64).abs();
            wall = now;
            clock_tick = Instant::now();
            if now >= zone_at || drift > 120000 {
                let next = scheduler::zone_signature();
                if next != zone || drift > 120000 {
                    let _ = app.emit_to("main", "sahib:clock-changed", ());
                    #[cfg(feature = "native-widget-experiment")]
                    experiment::request_refresh(&app);
                    #[cfg(target_os = "linux")]
                    linux::unload::refresh(&app);
                }
                zone = next;
                zone_at = now + 60000;
            }
            let state = app.state::<DesktopState>();
            let (due, tooltip) = {
                let Ok(mut d) = state.disk.lock() else { break };
                let timer_due = d.timer.tick(now);
                let quiet = d.timer.quiet(now);
                if timer_due {
                    state.timer_popup_pending.store(true, Ordering::Relaxed);
                }
                let DiskState {
                    schedule, fired, ..
                } = &mut *d;
                let (due, consumed_alerts) = if quiet {
                    scheduler::take_due_with_focus(schedule, fired, now, true)
                } else {
                    let due = scheduler::take_due(schedule, fired, now);
                    let consumed = !due.is_empty();
                    (due, consumed)
                };
                if timer_due
                    || consumed_alerts
                    || state.position_dirty.swap(false, Ordering::Relaxed)
                {
                    if let Err(e) = state.save(&d) {
                        eprintln!("[desktop] State save failed: {e}");
                    }
                }
                let tooltip = d
                    .schedule
                    .prayers
                    .iter()
                    .filter(|p| p.at > now)
                    .min_by_key(|p| p.at)
                    .map(|next| {
                        let name = if d.schedule.language == "ar" {
                            &next.name_ar
                        } else {
                            &next.name
                        };
                        let mins = (next.at - now) / 60000;
                        format!(
                            "Sahib · {name} · {} · {}h {}m",
                            next.clock,
                            mins / 60,
                            mins % 60
                        )
                    });
                (due, tooltip)
            };
            if state.timer_popup_pending.load(Ordering::Relaxed) {
                let monitor = app.primary_monitor().ok().flatten();
                if let Some(m) = monitor {
                    let pos = m.position();
                    let size = m.size();
                    if !taskbar::fullscreen(
                        (
                            pos.x,
                            pos.y,
                            pos.x + size.width as i32,
                            pos.y + size.height as i32,
                        ),
                        0,
                    ) {
                        if state.timer_popup_pending.swap(false, Ordering::Relaxed) {
                            let (p, ar) = {
                                let d = state.disk.lock().unwrap();
                                (d.prefs.clone(), d.schedule.language == "ar")
                            };
                            let notify_allowed = app
                                .notification()
                                .permission_state()
                                .map(|s| s == tauri_plugin_notification::PermissionState::Granted)
                                .unwrap_or(true);
                            if notify_allowed {
                                let _ = app
                                    .notification()
                                    .builder()
                                    .title(if ar {
                                        "انتهى المؤقت"
                                    } else {
                                        "Session timer finished"
                                    })
                                    .body(if ar {
                                        "أعد تشغيله أو غيّر المدة أو أوقفه من الأداة."
                                    } else {
                                        "Restart, change the duration or stop from the widget."
                                    })
                                    .show();
                            }
                            if !state.audio.active.load(Ordering::Relaxed)
                                && !due.iter().any(|e| e.sound != "off")
                            {
                                let _ = play(&app, &p.timer_sound, p.timer_volume);
                            }
                            // A finished timer must never expand the widget or take focus:
                            // the toast (when allowed) and the sound are the only signals.
                            emit_state(&app);
                        }
                    }
                }
            }
            #[cfg(feature = "native-widget-experiment")]
            if native_widget::active(&app) {
                native_widget::tick(&app);
            }
            // Window/tray APIs dispatch to the UI thread. Never hold the data
            // mutex here: a window event on that thread can also need the data.
            if tooltip != last_tooltip {
                if let Some(tray) = app.tray_by_id("sahib") {
                    let _ = tray.set_tooltip(tooltip.as_deref());
                }
                last_tooltip = tooltip;
            }
            for event in due {
                if event.notify {
                    if let Err(e) = app
                        .notification()
                        .builder()
                        .title(&event.title)
                        .body(&event.body)
                        .show()
                    {
                        eprintln!("[notification] {e}");
                    }
                }
                if let Err(e) = play(&app, &event.sound, event.volume) {
                    eprintln!("[audio] {e}");
                    let _ = app.emit("sahib:desktop-error", e);
                }
                let _ = app.emit("sahib:desktop-alert", &event);
            }
            #[cfg(target_os = "linux")]
            linux::plasmoid::publish(&app, now, &mut last_widget_key, &mut last_widget_write);
            if now >= refresh_at {
                let _ = app.emit_to("main", "sahib:refresh-schedule", ());
                #[cfg(feature = "native-widget-experiment")]
                experiment::request_refresh(&app);
                #[cfg(target_os = "linux")]
                linux::unload::refresh(&app);
                refresh_at = now + 6 * 60 * 60 * 1000;
            }
            let wait = {
                let d = state.disk.lock().unwrap();
                d.schedule
                    .alerts
                    .iter()
                    .filter(|e| e.at > now)
                    .map(|e| (e.at - now) as u64)
                    .min()
                    .unwrap_or(1000)
                    .clamp(100, 1000)
            };
            #[cfg(feature = "native-widget-experiment")]
            let wait = if native_widget::blinking() { wait.min(500) } else { wait };
            std::thread::sleep(Duration::from_millis(wait));
        }
    })
}

pub fn run() {
    tauri::Builder::default()
        .on_menu_event(|app, event| handle_menu(app, event.id.as_ref()))
        .plugin(tauri_plugin_single_instance::init(|app, args, _| {
            // Linux: the Plasma widget runs `sahib-desktop --widget` to toggle the prayer panel.
            #[cfg(not(windows))]
            if args.iter().any(|a| a == "--widget") {
                return linux::panel::toggle(app);
            }
            // The pointer reached the Plasma widget: preload the panel so the click opens it at once.
            #[cfg(target_os = "linux")]
            if args.iter().any(|a| a == "--widget-warm") {
                return linux::unload::warm_panel(app);
            }
            #[cfg(not(windows))]
            if linux::float::from_args(app, &args) {
                return;
            }
            let _ = args;
            show_main(app)
        }))
        .plugin(tauri_plugin_autostart::init(
            tauri_plugin_autostart::MacosLauncher::LaunchAgent,
            Some(vec!["--autostart"]),
        ))
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            desktop_state,
            desktop_timer,
            desktop_timer_audio,
            desktop_sync_schedule,
            desktop_adhkar_progress,
            desktop_open_float,
            desktop_float_pin,
            desktop_system_palette,
            desktop_set_preferences,
            desktop_show_main,
            desktop_hide_widget,
            desktop_stop_audio,
            desktop_test_notification,
            desktop_preview_audio,
            desktop_save_audio,
            desktop_remove_audio,
            desktop_open_url,desktop_experiment
            ,desktop_panel_phase,desktop_widget_action,desktop_widget_state,desktop_widget_size,desktop_widget_drag
        ])
        .setup(|app| {
            widget_watch::install_session_handler()?;
            let dir = app.path().app_data_dir()?;
            #[cfg(any(debug_assertions, feature = "desktop-qa"))]
            let dir = std::env::var_os("SAHIB_TEST_DATA_DIR").filter(|_| app.config().identifier == "com.sahib.companion.qa")
                .map(PathBuf::from)
                .unwrap_or(dir);
            fs::create_dir_all(&dir)?;
            let file = dir.join("desktop-state.json");
            #[allow(unused_mut)]
            let mut disk: DiskState = fs::read(&file)
                .ok()
                .and_then(|b| serde_json::from_slice(&b).ok())
                .unwrap_or_default();
            // Linux has no taskbar widget; the prayer panel opens on demand and never at startup.
            #[cfg(not(windows))]
            {
                disk.prefs.widget_visible = false;
            }
            let prefs = disk.prefs.clone();
            let ar = disk.schedule.language == "ar";
            let audio_app=app.handle().clone();
            app.manage(DesktopState {
                widget_watch: Mutex::new(None),
                widget_worker: Mutex::new(None),
                scheduler_worker: Mutex::new(None),
                disk: Mutex::new(disk),
                file,
                audio: NativeAudio::start(move || emit_state(&audio_app)),
                position_dirty: AtomicBool::new(false),
                widget_expanded: AtomicBool::new(false),
                widget_views: Mutex::new(HashMap::new()),
                creating_widgets: AtomicBool::new(false),
                timer_popup_pending: AtomicBool::new(false),
                widget_diagnostics: Mutex::new(widget_watch::Diagnostics::default()),
                adhkar_progress: Mutex::new(widget_state::Progress::default()),
            });
            #[cfg(feature = "native-widget-experiment")]
            app.manage(experiment::State::default());
            #[cfg(target_os = "linux")]
            app.manage(linux::unload::State::default());
            #[cfg(feature = "native-widget-experiment")]
            { app.manage(native_widget::State::default());native_widget::init(app.handle());experiment::start_qa_control(app.handle()); }
            for config in &app.config().app.windows {
                // Linux: the prayer panel page is built when it is opened (linux::panel::toggle), not kept hidden.
                #[cfg(target_os = "linux")]
                if config.label == "widget" {
                    continue;
                }
                #[cfg(feature = "native-widget-experiment")]
                if experiment::mode()!="keep" && (config.label=="widget"&&(!prefs.widget_visible||prefs.widget_mode=="taskbar"&&prefs.widget_renderer!="web"&&experiment::mode()=="native") || config.label=="main"&&prefs.start_minimized) {continue;}
                let h = app.handle().clone();
                let builder = tauri::WebviewWindowBuilder::from_config(app, config)?;
                // Linux: the main window draws its own title bar (js/linux-shell.js).
                #[cfg(not(windows))]
                let builder = if config.label == "main" { builder.decorations(false) } else { builder };
                #[cfg(any(debug_assertions, feature = "desktop-qa"))]
                let builder = if let Some(test_dir) = std::env::var_os("SAHIB_TEST_DATA_DIR").filter(|_| app.config().identifier == "com.sahib.companion.qa") {
                    let builder = builder.data_directory(PathBuf::from(test_dir).join("webview"));
                    // Elevated CI hosts ignore WebView2's environment overrides. Pass the
                    // isolated QA port through the API; this code is absent in release builds.
                    if let Some(port) = std::env::var("SAHIB_TEST_CDP_PORT")
                        .ok()
                        .and_then(|value| value.parse::<u16>().ok())
                        .filter(|port| *port > 0)
                    {
                        builder.additional_browser_args(&format!(
                            "--disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --remote-debugging-port={port} --enable-logging=stderr"
                        ))
                    } else {
                        builder
                    }
                } else {
                    builder
                };
                builder
                    .on_navigation(move |url| {
                        if url.host_str() == Some("tauri.localhost") || url.scheme() == "tauri" {
                            true
                        } else {
                            if ["http", "https"].contains(&url.scheme()) {
                                let _ = h.opener().open_url(url.to_string(), None::<&str>);
                            }
                            false
                        }
                    })
                    .build()?;
            }
            #[cfg(target_os = "linux")]
            if let Some(main) = app.get_webview_window("main") {
                linux::unload::lean(&main);
            }
            let menu = make_menu(app.handle(), ar)?;
            #[cfg(not(feature = "brand-preview"))]
            let tray_image = app.default_window_icon().unwrap().clone();
            #[cfg(feature = "brand-preview")]
            let tray_image = candidate_tray_image(app.handle())?;
            TrayIconBuilder::with_id("sahib")
                .icon(tray_image)
                .menu(&menu)
                .show_menu_on_left_click(false)
                .tooltip("Sahib")
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state: MouseButtonState::Up,
                        ..
                    } = event
                    {
                        show_main(tray.app_handle());
                    }
                })

                .build(app)?;
            #[cfg(feature = "native-widget-experiment")]
            ensure_widget_windows(app.handle(), &prefs);
            position_widget(app.handle(), &prefs);
            apply_widget(app.handle(), &prefs);
            // Linux: started by the Plasma widget (`--widget`), open only the prayer panel.
            #[cfg(not(windows))]
            let panel_only = std::env::args().any(|a| a == "--widget" || a == "--widget-warm" || a.starts_with("--float="));
            #[cfg(windows)]
            let panel_only = false;
            if !prefs.start_minimized && !panel_only {
                show_main(app.handle());
            }
            *app.state::<DesktopState>().scheduler_worker.lock().unwrap()=Some(start_scheduler(app.handle().clone()));
            #[cfg(not(windows))]
            if panel_only && !linux::float::from_args(app.handle(), &std::env::args().collect::<Vec<_>>()) {
                if std::env::args().any(|a| a == "--widget-warm") {
                    linux::unload::warm_panel(app.handle());
                } else {
                    linux::panel::toggle(app.handle());
                }
            }
            let handle=app.handle().clone();
            let (widget_events, watch)=widget_watch::start();
            *app.state::<DesktopState>().widget_watch.lock().unwrap()=Some(watch);
            let worker=std::thread::spawn(move || {
              #[cfg(feature = "native-widget-experiment")]
              let mut layout: Option<taskbar_host::Probe> = None;
              let mut audit_at=Instant::now();
              while !widget_watch::STOPPING.load(Ordering::Acquire) {
                match widget_events.recv_timeout(Duration::from_millis(100)) {
                    Err(std::sync::mpsc::RecvTimeoutError::Disconnected) => break,
                    Err(std::sync::mpsc::RecvTimeoutError::Timeout) if Instant::now()<audit_at => continue,
                    _ => {}
                }
                std::thread::sleep(Duration::from_millis(120));
                while widget_events.try_recv().is_ok() {}
                if widget_watch::quiescing() { continue; }
                audit_at=Instant::now()+Duration::from_secs(10);
                let prefs=handle.state::<DesktopState>().disk.lock().unwrap().prefs.clone();
                #[cfg(feature = "native-widget-experiment")]
                let native=native_widget::active(&handle);
                #[cfg(not(feature = "native-widget-experiment"))]
                let native=false;
                #[cfg(feature = "native-widget-experiment")]
                if native && !widget_watch::quiescing() {
                    let snapshot = layout.get_or_insert_with(taskbar_host::Probe::new).snapshot();
                    *handle.state::<native_widget::State>().hosts.lock().unwrap() = snapshot;
                }
                #[cfg(feature = "native-widget-experiment")]
                if !native { layout = None; }
                if !native { ensure_widget_windows(&handle,&prefs); }
                let h=handle.clone();
                let _=handle.run_on_main_thread(move || {
                    if widget_watch::quiescing() { return; }
                    let state=h.state::<DesktopState>();
                    let prefs=state.disk.lock().unwrap().prefs.clone();
                    if native { ensure_widget_windows(&h,&prefs); }
                    if prefs.widget_visible {apply_widget(&h,&prefs);}
                });
              }
            });
            *app.state::<DesktopState>().widget_worker.lock().unwrap()=Some(worker);
            Ok(())
        })
        .on_window_event(|window, event| {
            if widget_watch::quiescing() { return; }
            // Floating windows just close: no close-to-tray, and never an app exit.
            if window.label().starts_with("float-") {
                // Linux: the hidden main page stayed loaded for the float's counts; it may go now.
                #[cfg(target_os = "linux")]
                if matches!(event, WindowEvent::Destroyed) {
                    linux::unload::schedule(window.app_handle());
                }
                return;
            }
            if let WindowEvent::CloseRequested { api, .. } = event {
                let app = window.app_handle();
                let state = app.state::<DesktopState>();
                let mut d = state.disk.lock().unwrap();
                if is_widget(window.label()) || window.label().starts_with("native-widget") {
                    api.prevent_close();
                    d.prefs.widget_visible = false;
                    let _ = state.save(&d);
                    let _ = window.hide();
                    #[cfg(target_os = "linux")]
                    if window.label() == "widget" {
                        linux::unload::drop_panel(app);
                    }
                } else if d.prefs.close_to_tray {
                    api.prevent_close();
                    let _ = window.hide();
                    #[cfg(target_os = "linux")]
                    if window.label() == "main" {
                        linux::unload::schedule(app);
                    }
                    #[cfg(feature = "native-widget-experiment")]
                    if experiment::mode() != "keep" {
                        app.state::<experiment::State>().retiring.store(true,Ordering::Relaxed);
                        let ex=app.state::<experiment::State>();
                        if ex.ready.load(Ordering::Acquire){let _ = window.emit("sahib:prepare-unload", ());}else{ex.close_pending.store(true,Ordering::Release);}
                    }
                } else {
                    drop(d);
                    app.exit(0);
                }
            } else if let WindowEvent::Focused(false) = event {
                // Windows: clicking away collapses the taskbar panel. Linux: KWin often denies focus to a
                // window opened from the Plasma widget, which would collapse the panel the moment it opens.
                #[cfg(windows)]
                if is_widget(window.label()) {
                    let state=window.state::<DesktopState>();
                    let expanded={let mut views=state.widget_views.lock().unwrap();let view=views.entry(window.label().into()).or_default();let old=view.expanded;view.expanded=false;old};
                    if window.label()=="widget"{state.widget_expanded.store(false,Ordering::Relaxed);}
                    let prefs=state.disk.lock().unwrap().prefs.clone();
                    if prefs.widget_mode=="taskbar"&&expanded{apply_widget(window.app_handle(),&prefs);emit_state(window.app_handle());}
                }
            } else if let WindowEvent::Moved(position) = event {
                if is_widget(window.label()) {
                    let state = window.state::<DesktopState>();
                    let floating = {
                        let mut views=state.widget_views.lock().unwrap();
                        let view=views.entry(window.label().into()).or_default();
                        if view.effective_mode=="floating" {view.floating_position=Some((position.x,position.y));true} else {false}
                    };
                    if let Ok(mut d) = state.disk.lock() {
                        if window.label()=="widget" && (d.prefs.widget_mode=="floating" || floating) {
                            d.prefs.widget_position = Some((position.x, position.y));
                            state.position_dirty.store(true, Ordering::Relaxed);
                        }
                    };
                }
            }
        })
        .build(tauri::generate_context!())
        .expect("Could not start Sahib")
        .run(|app, event| {
            #[cfg(feature = "native-widget-experiment")]
            if let tauri::RunEvent::ExitRequested{code:None,api,..}=&event {
                if widget_watch::STOPPING.load(Ordering::Acquire) && !SHUTDOWN_READY.load(Ordering::Acquire) {
                    api.prevent_exit();
                    return;
                }
                // Wry emits code=None only when its last window is destroyed.
                // Keep intentional idle WebView retirement alive, never a real exit.
                if experiment::mode()!="keep" && !widget_watch::STOPPING.load(Ordering::Acquire)
                    && HEADLESS_RETIREMENT.swap(false, Ordering::AcqRel) { api.prevent_exit(); return; }
            }
            // Linux: unloading the last page (main or panel) is not an exit; the tray keeps running.
            #[cfg(target_os = "linux")]
            if let tauri::RunEvent::ExitRequested{code:None,api,..}=&event {
                if !widget_watch::STOPPING.load(Ordering::Acquire) && HEADLESS_RETIREMENT.swap(false, Ordering::AcqRel) {
                    api.prevent_exit();
                    return;
                }
            }
            if let tauri::RunEvent::ExitRequested{code,api,..}=&event {
                if !SHUTDOWN_READY.load(Ordering::Acquire) { api.prevent_exit(); }
                if !widget_watch::STOPPING.swap(true, Ordering::AcqRel) {
                    let h=app.clone();
                    let code=code.unwrap_or(0);
                    // Keep pumping the UI while an in-flight window operation completes.
                    std::thread::spawn(move || {
                        stop_widget_workers(&h);
                        SHUTDOWN_READY.store(true, Ordering::Release);
                        h.exit(code);
                    });
                }
            }
            if let tauri::RunEvent::Exit = event {
                widget_watch::STOPPING.store(true, Ordering::Release);
                #[cfg(feature = "native-widget-experiment")]
                native_widget::shutdown(app);
                #[cfg(feature = "native-widget-experiment")]
                native_text::shutdown();
                // Session termination bypasses ExitRequested in Tao. Hooks have no UI dependency.
                if let Some(mut watch)=app.state::<DesktopState>().widget_watch.lock().unwrap().take() { watch.stop(); }
                let state = app.state::<DesktopState>();
                if let Ok(d) = state.disk.lock() {
                    let _ = state.save(&d);
                };
            }
        });
}

#[cfg(windows)]
fn hwnd_of(w: &tauri::WebviewWindow) -> Option<isize> {
    w.hwnd().ok().map(|h| h.0 as isize)
}
#[cfg(not(windows))]
fn hwnd_of(_w: &tauri::WebviewWindow) -> Option<isize> {
    None
}

static HEADLESS_RETIREMENT: AtomicBool = AtomicBool::new(false);
static SHUTDOWN_READY: AtomicBool = AtomicBool::new(false);

fn retire_webview(window: &tauri::WebviewWindow) -> tauri::Result<()> {
    HEADLESS_RETIREMENT.store(window.app_handle().webview_windows().len() == 1, Ordering::Release);
    let result = window.destroy();
    if result.is_err() {
        HEADLESS_RETIREMENT.store(false, Ordering::Release);
    }
    result
}

fn stop_widget_workers(app: &tauri::AppHandle) {
    let state = app.state::<DesktopState>();
    if let Some(mut watch) = state.widget_watch.lock().unwrap().take() {
        watch.stop();
    }
    let worker = state.widget_worker.lock().unwrap().take();
    if let Some(worker) = worker {
        let _ = worker.join();
    }
    let scheduler = state.scheduler_worker.lock().unwrap().take();
    if let Some(scheduler) = scheduler {
        let _ = scheduler.join();
    }
}
