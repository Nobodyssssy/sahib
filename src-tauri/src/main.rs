#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
fn main() {
    // NVIDIA proprietary driver + Wayland + WebKitGTK renders a blank window with the DMABUF renderer.
    #[cfg(target_os = "linux")]
    if std::env::var_os("WEBKIT_DISABLE_DMABUF_RENDERER").is_none() {
        std::env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1");
    }
    sahib_desktop_lib::run();
}
