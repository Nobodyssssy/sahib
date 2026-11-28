#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
fn main() {
    // NVIDIA proprietary driver + Wayland + WebKitGTK renders a blank window when the DMABUF renderer shares
    // GPU buffers. Disabling the renderer instead (WEBKIT_DISABLE_DMABUF_RENDERER=1) falls back to a path that
    // paints only damaged regions into a transparent window: the prayer panel showed just its ticking countdown.
    // Shared-memory buffers keep the DMABUF renderer and paint complete frames. Either variable set by the
    // user wins.
    #[cfg(target_os = "linux")]
    if std::env::var_os("WEBKIT_DISABLE_DMABUF_RENDERER").is_none()
        && std::env::var_os("WEBKIT_DMABUF_RENDERER_FORCE_SHM").is_none()
    {
        std::env::set_var("WEBKIT_DMABUF_RENDERER_FORCE_SHM", "1");
    }
    sahib_desktop_lib::run();
}
