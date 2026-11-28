//! Non-Windows stand-in for taskbar.rs: there is no Windows shell, so geometry helpers report "nothing".
type Area = (i32, i32, i32, i32);

pub fn shell_interaction() -> bool {
    false
}
pub fn shell_safe_position(
    b: (i32, i32, u32, u32),
    _area: Area,
    _scale: f64,
) -> (i32, i32, u32, u32) {
    b
}
pub fn cursor_x() -> i32 {
    0
}
pub fn fullscreen(_monitor: Area, _widget: isize) -> bool {
    false
}
pub fn safe_edges(bar: Area, _scale: f64) -> (i32, i32, bool) {
    (bar.0, bar.2, false)
}
pub fn panel_rect(
    work: Area,
    _bar: Option<Area>,
    anchor: i32,
    scale: f64,
    height: f64,
) -> (i32, i32, u32, u32) {
    let w = (380.0 * scale).round() as i32;
    let h = (height * scale).ceil() as i32;
    let x = anchor.clamp(work.0, (work.2 - w).max(work.0));
    (
        x,
        (work.3 - h).max(work.1),
        w.max(1) as u32,
        h.max(1) as u32,
    )
}
pub fn system_light() -> bool {
    false
}
pub fn bounds(_monitor: Area) -> Option<Area> {
    None
}
pub fn vertical_bounds(_monitor: Area) -> Option<Area> {
    None
}
