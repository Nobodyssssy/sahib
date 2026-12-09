//! "Desktop colours" theme: the active KDE colour scheme, read from `kdeglobals`. Read-only; nothing is
//! written. Other desktops (no kdeglobals) get an error and the page keeps its own palette.
use serde_json::{json, Value};
use std::path::PathBuf;

fn kdeglobals() -> Option<PathBuf> {
    let base = std::env::var_os("XDG_CONFIG_HOME")
        .map(PathBuf::from)
        .or_else(|| std::env::var_os("HOME").map(|h| PathBuf::from(h).join(".config")))?;
    Some(base.join("kdeglobals"))
}

fn rgb(value: &str) -> Option<[u8; 3]> {
    let mut parts = value.split(',').map(|p| p.trim().parse::<u8>().ok());
    Some([parts.next()??, parts.next()??, parts.next()??])
}

/// `[Colors:Window]`, `[Colors:View]`, `[Colors:Selection]` keys from an INI text.
pub fn parse(text: &str) -> Option<Value> {
    let mut section = "";
    let mut get = std::collections::HashMap::new();
    for line in text.lines() {
        let line = line.trim();
        if let Some(name) = line.strip_prefix('[').and_then(|l| l.strip_suffix(']')) {
            section = name;
        } else if let Some((key, value)) = line.split_once('=') {
            if section.starts_with("Colors:") {
                if let Some(c) = rgb(value) {
                    get.insert(format!("{section}/{}", key.trim()), c);
                }
            }
        }
    }
    let pick = |k: &str| get.get(k).copied();
    let view = pick("Colors:View/BackgroundNormal")?;
    Some(json!({
        "window": pick("Colors:Window/BackgroundNormal").unwrap_or(view),
        "view": view,
        "text": pick("Colors:View/ForegroundNormal")?,
        "textInactive": pick("Colors:View/ForegroundInactive").or(pick("Colors:View/ForegroundNormal"))?,
        "accent": pick("Colors:Selection/BackgroundNormal")?,
        "accentText": pick("Colors:Selection/ForegroundNormal").unwrap_or([255, 255, 255]),
    }))
}

pub fn read() -> Result<Value, String> {
    let path = kdeglobals().ok_or("No config folder")?;
    let text = std::fs::read_to_string(&path).map_err(|e| format!("{}: {e}", path.display()))?;
    parse(&text).ok_or_else(|| "No KDE colour scheme found".into())
}

#[cfg(test)]
mod tests {
    use super::parse;

    #[test]
    fn reads_window_view_and_selection_colours() {
        let text = "[General]\nColorScheme=X\n[Colors:View]\nBackgroundNormal=26,27,38\nForegroundNormal=192,202,245\nForegroundInactive=169,177,214\n[Colors:Window]\nBackgroundNormal=22,22,30\n[Colors:Selection]\nBackgroundNormal=122,162,247\nForegroundNormal=16,16,20\n";
        let v = parse(text).unwrap();
        assert_eq!(v["view"], serde_json::json!([26, 27, 38]));
        assert_eq!(v["window"], serde_json::json!([22, 22, 30]));
        assert_eq!(v["accent"], serde_json::json!([122, 162, 247]));
        assert_eq!(v["accentText"], serde_json::json!([16, 16, 20]));
    }

    #[test]
    fn missing_scheme_gives_none() {
        assert!(parse("[General]\nfoo=1\n").is_none());
    }
}
