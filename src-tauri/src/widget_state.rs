//! Snapshot for the KDE panel plasmoid: ~/.local/share/sahib/widget-state.json (Linux only at runtime).
//! The plasmoid computes the countdown itself from `next.at`; this file only changes when the
//! next prayer, phase or adhkar progress changes, plus a heartbeat so the plasmoid can spot a dead app.
use crate::scheduler::{Moment, Schedule};
use serde_json::{json, Value};

#[derive(Clone, Copy, Default, PartialEq, Debug)]
pub struct Progress {
    pub morning: (u32, u32),
    pub evening: (u32, u32),
    /// When the app reported these counts (ms). Counts from an earlier local day read as 0 done, so the
    /// panel resets at midnight even if the hidden page has not pushed its new-day counts yet.
    pub at: i64,
}

const ENTERED_MS: i64 = 10 * 60_000;
const PRAYERS: [&str; 5] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

/// Returns (state, change key). The key excludes `updatedAt`, so equal keys need no rewrite.
pub fn build(now: i64, schedule: &Schedule, progress: Progress, show_seconds: bool) -> (Value, String) {
    let next: Option<&Moment> = schedule.prayers.iter().filter(|p| p.at > now).min_by_key(|p| p.at);
    let entered: Option<&Moment> = schedule
        .widget_days
        .iter()
        .flat_map(|d| d.prayers.iter())
        .filter(|p| PRAYERS.contains(&p.name.as_str()) && p.at <= now && now - p.at < ENTERED_MS)
        .max_by_key(|p| p.at);
    let lead_ms = if schedule.lead_minutes > 0 { schedule.lead_minutes } else { 10 } * 60_000;
    let phase = if entered.is_some() {
        "entered"
    } else if next.is_some_and(|n| n.at - now <= lead_ms) {
        "approaching"
    } else {
        "quiet"
    };
    let moment = |m: &Moment| json!({"name": m.name, "nameAr": m.name_ar, "at": m.at, "clock": m.clock});
    let day = schedule.widget_days.iter().find(|d| d.start <= now && now < d.end);
    let fresh = day.map_or(true, |d| d.start <= progress.at && progress.at < d.end);
    let done = |n: u32| if fresh { n } else { 0 };
    let adhkar = ((done(progress.morning.0), progress.morning.1), (done(progress.evening.0), progress.evening.1));
    let today = day.map(|d| {
        json!({
            "label": d.label,
            "hijri": d.hijri,
            "prayers": d.prayers.iter().map(moment).collect::<Vec<_>>(),
        })
    });
    let value = json!({
        "version": 1,
        "updatedAt": now,
        "language": schedule.language,
        "showSeconds": show_seconds,
        "phase": phase,
        "leadMinutes": lead_ms / 60_000,
        "next": next.map(moment),
        "entered": entered.map(moment),
        "today": today,
        "adhkar": {
            "morning": {"done": adhkar.0 .0, "total": adhkar.0 .1},
            "evening": {"done": adhkar.1 .0, "total": adhkar.1 .1},
        },
    });
    let key = format!(
        "{phase}|{:?}|{:?}|{}|{:?}|{:?}|{show_seconds}",
        next.map(|n| (&n.name, n.at)),
        entered.map(|n| (&n.name, n.at)),
        schedule.language,
        adhkar,
        day.map(|d| (d.start, d.prayers.iter().map(|p| p.at).collect::<Vec<_>>()))
    );
    (value, key)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::scheduler::WidgetDay;

    const T: i64 = 1_800_000_000_000;
    const MIN: i64 = 60_000;
    fn moment(name: &str, at: i64) -> Moment {
        Moment { name: name.into(), name_ar: name.into(), at, clock: "12:00".into() }
    }
    fn schedule(lead: i64) -> Schedule {
        Schedule {
            prayers: vec![moment("Asr", T), moment("Maghrib", T + 180 * MIN)],
            widget_days: vec![WidgetDay {
                prayers: vec![moment("Dhuhr", T - 200 * MIN), moment("Sunrise", T - 10 * MIN), moment("Asr", T)],
                ..Default::default()
            }],
            lead_minutes: lead,
            language: "en".into(),
            ..Default::default()
        }
    }
    fn phase(now: i64, lead: i64) -> String {
        build(now, &schedule(lead), Progress::default(), true).0["phase"].as_str().unwrap().to_string()
    }

    #[test]
    fn quiet_then_approaching_then_entered_then_quiet() {
        assert_eq!(phase(T - 11 * MIN, 10), "quiet");
        assert_eq!(phase(T - 10 * MIN, 10), "approaching");
        assert_eq!(phase(T - 1, 10), "approaching");
        assert_eq!(phase(T, 10), "entered");
        assert_eq!(phase(T + 9 * MIN, 10), "entered");
        assert_eq!(phase(T + 10 * MIN, 10), "quiet");
    }

    #[test]
    fn lead_minutes_follow_the_schedule_and_default_to_ten() {
        assert_eq!(phase(T - 60 * MIN, 120), "approaching");
        assert_eq!(build(T - 60 * MIN, &schedule(0), Progress::default(), true).0["leadMinutes"], 10);
    }

    #[test]
    fn sunrise_never_counts_as_an_entered_prayer() {
        assert_eq!(phase(T - 10 * MIN + 1, 1), "quiet");
    }

    #[test]
    fn next_prayer_is_the_first_future_one_and_progress_is_included() {
        let p = Progress { morning: (3, 7), evening: (0, 5), at: 0 };
        let (v, _) = build(T - 5 * MIN, &schedule(10), p, true);
        assert_eq!(v["next"]["name"], "Asr");
        assert_eq!(v["next"]["at"], T);
        assert_eq!(v["adhkar"]["morning"]["done"], 3);
        assert_eq!(v["adhkar"]["evening"]["total"], 5);
        let (after, _) = build(T + 20 * MIN, &schedule(10), p, true);
        assert_eq!(after["next"]["name"], "Maghrib");
    }

    #[test]
    fn key_ignores_time_but_tracks_phase_and_progress() {
        let s = schedule(10);
        let a = build(T - 30 * MIN, &s, Progress::default(), true).1;
        let b = build(T - 29 * MIN, &s, Progress::default(), true).1;
        assert_eq!(a, b);
        assert_ne!(a, build(T - 5 * MIN, &s, Progress::default(), true).1);
        assert_ne!(a, build(T - 30 * MIN, &s, Progress { morning: (1, 7), ..Default::default() }, true).1);
    }

    #[test]
    fn adhkar_counts_from_an_earlier_day_read_as_zero() {
        let mut s = schedule(10);
        s.widget_days[0].start = T - 12 * 60 * MIN;
        s.widget_days[0].end = T + 12 * 60 * MIN;
        let today = Progress { morning: (3, 7), evening: (2, 5), at: T - 60 * MIN };
        let (v, _) = build(T, &s, today, true);
        assert_eq!(v["adhkar"]["morning"]["done"], 3);
        let yesterday = Progress { at: s.widget_days[0].start - 1, ..today };
        let (v, _) = build(T, &s, yesterday, true);
        assert_eq!(v["adhkar"]["morning"]["done"], 0);
        assert_eq!(v["adhkar"]["evening"]["done"], 0);
        assert_eq!(v["adhkar"]["morning"]["total"], 7);
    }

    #[test]
    fn today_lists_the_current_days_prayers_with_label() {
        let mut s = schedule(10);
        s.widget_days[0].start = T - 12 * 60 * MIN;
        s.widget_days[0].end = T + 12 * 60 * MIN;
        s.widget_days[0].label = "Friday".into();
        s.widget_days[0].hijri = "1 Rajab".into();
        let (v, _) = build(T, &s, Progress::default(), true);
        assert_eq!(v["today"]["label"], "Friday");
        assert_eq!(v["today"]["hijri"], "1 Rajab");
        let names: Vec<&str> = v["today"]["prayers"].as_array().unwrap().iter().map(|p| p["name"].as_str().unwrap()).collect();
        assert_eq!(names, ["Dhuhr", "Sunrise", "Asr"]);
        let (outside, _) = build(T + 13 * 60 * MIN, &s, Progress::default(), true);
        assert!(outside["today"].is_null());
    }

    #[test]
    fn show_seconds_is_exported_and_tracked_in_the_key() {
        let s = schedule(10);
        let (on, key_on) = build(T - 30 * MIN, &s, Progress::default(), true);
        let (off, key_off) = build(T - 30 * MIN, &s, Progress::default(), false);
        assert_eq!(on["showSeconds"], true);
        assert_eq!(off["showSeconds"], false);
        assert_ne!(key_on, key_off);
    }

    #[test]
    fn empty_schedule_has_no_next() {
        let (v, _) = build(T, &Schedule::default(), Progress::default(), true);
        assert!(v["next"].is_null());
        assert_eq!(v["phase"], "quiet");
    }
}
