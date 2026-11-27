//! Countdown text shared by the native widget. Mirrors `formatCountdownDisplay` in js/prayer.js.
//! Seconds round UP so the clock never reads 00:00 before the prayer time.

/// `remaining_ms <= 0` is the "Now" state: the caller supplies the localized label.
pub fn format(remaining_ms: i64, show_seconds: bool, now_label: &str) -> String {
    if remaining_ms <= 0 {
        return now_label.to_string();
    }
    let secs = (remaining_ms + 999) / 1000;
    if secs >= 600 {
        if show_seconds {
            format!("{:02}:{:02}:{:02}", secs / 3600, secs / 60 % 60, secs % 60)
        } else {
            format!("{:02}:{:02}", secs / 3600, secs / 60 % 60)
        }
    } else if secs >= 60 {
        format!("{}:{:02}", secs / 60, secs % 60)
    } else {
        format!("{}s", secs)
    }
}

#[cfg(test)]
mod tests {
    use super::format;

    #[test]
    fn final_minute_shows_seconds_not_zero_clock() {
        assert_eq!(format(59_000, false, "Now"), "59s");
        assert_eq!(format(1_000, false, "Now"), "1s");
        assert_eq!(format(1, true, "Now"), "1s");
        assert_eq!(format(1_000, true, "Now"), "1s");
    }

    #[test]
    fn at_and_after_prayer_time_is_now() {
        assert_eq!(format(0, false, "Now"), "Now");
        assert_eq!(format(-1_000, true, "Now"), "Now");
    }

    #[test]
    fn under_ten_minutes_is_m_ss() {
        assert_eq!(format(599_000, false, "Now"), "9:59");
        assert_eq!(format(60_000, false, "Now"), "1:00");
        assert_eq!(format(61_500, true, "Now"), "1:02");
    }

    #[test]
    fn ten_minutes_and_up_is_clock() {
        assert_eq!(format(600_000, false, "Now"), "00:10");
        assert_eq!(format(3_725_000, false, "Now"), "01:02");
        assert_eq!(format(3_725_000, true, "Now"), "01:02:05");
    }
}
