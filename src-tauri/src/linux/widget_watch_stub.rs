//! Non-Windows stand-in for widget_watch.rs: no taskbar/z-order watching.
use serde::Serialize;
use std::{
    collections::HashMap,
    sync::{
        atomic::{AtomicBool, Ordering},
        mpsc::{sync_channel, Receiver},
    },
};

pub static STOPPING: AtomicBool = AtomicBool::new(false);
pub static LAYOUT_DIRTY: AtomicBool = AtomicBool::new(true);
pub fn quiescing() -> bool {
    STOPPING.load(Ordering::Acquire)
}
pub fn install_session_handler() -> std::io::Result<()> {
    Ok(())
}
pub struct Watch;
impl Watch {
    pub fn stop(&mut self) {
        STOPPING.store(true, Ordering::Release);
    }
}
pub fn start() -> (Receiver<u32>, Watch) {
    let (_tx, rx) = sync_channel(1);
    (rx, Watch)
}
#[derive(Serialize, Clone, PartialEq, Default)]
#[serde(rename_all = "camelCase")]
pub struct Rect {
    pub left: i32,
    pub top: i32,
    pub right: i32,
    pub bottom: i32,
}
#[derive(Serialize, Clone, PartialEq, Default)]
#[serde(rename_all = "camelCase")]
pub struct Observation {
    pub valid: bool,
    pub visible: bool,
    pub minimized: bool,
    pub cloaked: u32,
    pub topmost: bool,
    pub bounds: Rect,
    pub widget_rank: i32,
    pub taskbar_rank: i32,
    pub covered_by_taskbar: bool,
    pub covering_class: String,
    pub foreground_class: String,
    pub foreground: isize,
}
pub fn observe(_handle: isize) -> Observation {
    Observation::default()
}
pub fn recover_order(_handle: isize) -> bool {
    false
}
#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Diagnostics {
    pub audits: u64,
    pub operations: HashMap<String, u64>,
    pub latest: HashMap<String, serde_json::Value>,
}
impl Diagnostics {
    pub fn operation(&mut self, name: &str) {
        *self.operations.entry(name.into()).or_default() += 1;
    }
    pub fn record<T: Serialize>(
        &mut self,
        _state_file: &std::path::Path,
        _label: &str,
        _reason: &str,
        _observation: Observation,
        _context: &T,
        _action: &str,
    ) {
        self.audits += 1;
    }
}
