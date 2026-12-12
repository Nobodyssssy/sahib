//! Linux / KDE Plasma: bring the prayer panel to the front, next to the click that opened it.
//!
//! The panel is opened by `sahib-desktop --widget`, run by the Plasma widget, which hands over no
//! XDG activation token. KWin's focus-stealing prevention therefore maps the panel *below* the active
//! window, and Wayland gives the client no way to raise or position itself. A short-lived KWin script
//! (loaded over D-Bus with `gdbus`, part of GLib) activates the panel and places it on the monitor under
//! the cursor, below a top panel or above a bottom one. Outside KDE the calls fail quietly and the
//! compositor places the window as usual.
use std::{path::PathBuf, process::Command, thread, time::Duration};
use tauri::Manager;

const PANEL_SCRIPT: &str = "sahib-panel";
const KEEP_ABOVE_SCRIPT: &str = "sahib-keep-above";

/// Latest run per script name. A newer run of the same script replaces the older one at once, and an
/// older run must not unload it. (One global lock held for two seconds made quick clicks queue up, so
/// the panel stayed where it was mapped until its turn came.)
static GENERATIONS: std::sync::Mutex<Vec<(&'static str, u64)>> = std::sync::Mutex::new(Vec::new());

fn bump(name: &'static str) -> u64 {
    let mut gens = GENERATIONS.lock().unwrap_or_else(|e| e.into_inner());
    match gens.iter_mut().find(|(n, _)| *n == name) {
        Some((_, g)) => {
            *g += 1;
            *g
        }
        None => {
            gens.push((name, 1));
            1
        }
    }
}

fn is_latest(name: &str, generation: u64) -> bool {
    GENERATIONS
        .lock()
        .unwrap_or_else(|e| e.into_inner())
        .iter()
        .any(|(n, g)| *n == name && *g == generation)
}

fn gdbus(args: &[&str]) -> Option<String> {
    let out = Command::new("gdbus")
        .args(["call", "--session", "--dest", "org.kde.KWin"])
        .args(args)
        .output()
        .ok()?;
    out.status
        .success()
        .then(|| String::from_utf8_lossy(&out.stdout).into_owned())
}

fn unload(name: &str) {
    let _ = gdbus(&[
        "--object-path",
        "/Scripting",
        "--method",
        "org.kde.kwin.Scripting.unloadScript",
        name,
    ]);
}

fn script(pid: u32, title: &str, output: Option<&str>) -> String {
    let title = serde_json::to_string(title).unwrap_or_default();
    let output = serde_json::to_string(&output).unwrap_or_default();
    format!(
        r#"const pid = {pid}, title = {title}, wanted = {output};
const isPanel = w => w && w.pid === pid && w.caption.startsWith(title);
function present(w) {{
  const c = workspace.cursorPos;
  const out = (wanted && workspace.screens.find(s => s.name === wanted)) || workspace.screenAt(c) || w.output;
  const area = workspace.clientArea(KWin.PlacementArea, out, workspace.currentDesktop);
  const cx = wanted ? area.x + area.width / 2 : c.x, cy = wanted ? area.y : c.y;
  const top = cy < area.y + area.height / 2, gap = 8;
  let size = "";
  const place = () => {{
    const g = w.frameGeometry, key = g.width + "x" + g.height;
    if (key === size) return;
    size = key;
    const x = Math.max(area.x + gap, Math.min(cx - g.width / 2, area.x + area.width - g.width - gap));
    const y = top ? area.y + gap : area.y + area.height - g.height - gap;
    w.frameGeometry = {{ x: Math.round(x), y: Math.round(y), width: g.width, height: g.height }};
  }};
  place();
  // The page fits the window to its content right after it opens; keep the panel anchored meanwhile.
  w.frameGeometryChanged.connect(place);
  workspace.activeWindow = w;
}}
const found = workspace.windowList().find(isPanel);
if (found) present(found); else workspace.windowAdded.connect(w => {{ if (isPanel(w)) present(w); }});
"#
    )
}

/// Call right after showing the panel window. Returns immediately; the work runs on its own thread.
pub fn present(app: &tauri::AppHandle) {
    let Some(window) = app.get_webview_window("widget") else {
        return;
    };
    let title = window
        .title()
        .unwrap_or_else(|_| "Sahib · Next prayer".into());
    thread::spawn(move || {
        let kde = std::env::var("XDG_CURRENT_DESKTOP")
            .is_ok_and(|d| d.split(':').any(|p| p.eq_ignore_ascii_case("KDE")));
        if !kde {
            return;
        }
        #[cfg(any(debug_assertions, feature = "desktop-qa"))]
        let output = std::env::var("SAHIB_PANEL_OUTPUT").ok();
        #[cfg(not(any(debug_assertions, feature = "desktop-qa")))]
        let output: Option<String> = None;
        run(PANEL_SCRIPT, &script(std::process::id(), &title, output.as_deref()));
    });
}

/// Loads `source` into KWin under `name`, runs it, and unloads it two seconds later unless a newer
/// run of the same name has replaced it by then. Blocks the calling thread only.
fn run(name: &'static str, source: &str) {
    // Load/unload must not interleave between two runs; the two-second wait happens outside this lock.
    static LOADING: std::sync::Mutex<()> = std::sync::Mutex::new(());
    let generation = bump(name);
    let dir = std::env::var_os("XDG_RUNTIME_DIR")
        .map(PathBuf::from)
        .unwrap_or_else(std::env::temp_dir);
    let path = dir.join(format!("{name}-{}-{generation}.js", std::process::id()));
    {
        let _guard = LOADING.lock().unwrap_or_else(|e| e.into_inner());
        if !is_latest(name, generation) || std::fs::write(&path, source).is_err() {
            return;
        }
        unload(name);
        let path_arg = path.to_string_lossy().into_owned();
        let id = gdbus(&[
            "--object-path",
            "/Scripting",
            "--method",
            "org.kde.kwin.Scripting.loadScript",
            &path_arg,
            name,
        ])
        .and_then(|s| {
            s.trim_matches(|c: char| !c.is_ascii_digit() && c != '-')
                .parse::<i32>()
                .ok()
        });
        match id {
            Some(id) if id >= 0 => {
                let _ = gdbus(&[
                    "--object-path",
                    &format!("/Scripting/Script{id}"),
                    "--method",
                    "org.kde.kwin.Script.run",
                ]);
            }
            _ => eprintln!("[panel] KWin script not loaded"),
        }
    }
    // Long enough for the window to map and fit its content; then the user may move it freely.
    thread::sleep(Duration::from_secs(2));
    let _guard = LOADING.lock().unwrap_or_else(|e| e.into_inner());
    if is_latest(name, generation) {
        unload(name);
    }
    let _ = std::fs::remove_file(&path);
}

/// Wayland gives a client no "always on top"; KWin can set it for this process's window with that title.
pub fn keep_above(title: String, pinned: bool) {
    let pid = std::process::id();
    let title = serde_json::to_string(&title).unwrap_or_default();
    thread::spawn(move || {
        run(KEEP_ABOVE_SCRIPT, &format!(
            "workspace.windowList().filter(w => w.pid === {pid} && w.caption.startsWith({title})).forEach(w => w.keepAbove = {pinned});\n"
        ));
    });
}

#[cfg(test)]
mod tests {
    #[test]
    fn script_escapes_title_and_output() {
        let s = super::script(42, "Sahib \"x\"", Some("HDMI-A-2"));
        assert!(
            s.starts_with("const pid = 42, title = \"Sahib \\\"x\\\"\", wanted = \"HDMI-A-2\";")
        );
        assert!(super::script(1, "t", None).contains("wanted = null;"));
    }

    #[test]
    fn a_newer_run_supersedes_an_older_one_per_name() {
        let a = super::bump("test-a");
        let b = super::bump("test-a");
        let other = super::bump("test-b");
        assert!(!super::is_latest("test-a", a));
        assert!(super::is_latest("test-a", b));
        assert!(super::is_latest("test-b", other));
    }
}
