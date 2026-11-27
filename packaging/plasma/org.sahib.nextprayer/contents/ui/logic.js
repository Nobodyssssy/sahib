.pragma library

// Countdown text. Mirrors formatCountdownDisplay in js/prayer.js: seconds round up, never "00:00" before T.
function countdown(remainingMs, name) {
    if (!isFinite(remainingMs) || remainingMs <= 0)
        return name ? "Now \u00b7 " + name : "Now"
    var secs = Math.ceil(remainingMs / 1000)
    var h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60
    var p = function (n) { return (n < 10 ? "0" : "") + n }
    if (secs >= 600)
        return p(h) + ":" + p(m) + ":" + p(s)
    if (secs >= 60)
        return m + ":" + p(s)
    return secs + "s"
}

// Parses widget-state.json text. Returns null when missing/invalid.
function parse(text) {
    try {
        var v = JSON.parse(text)
        return (v && v.version === 1) ? v : null
    } catch (e) {
        return null
    }
}

// The app rewrites the file at least every 60 s; older than 150 s means Sahib is not running.
function isStale(snap, nowMs) {
    return !snap || nowMs - snap.updatedAt > 150000
}

// What the panel shows right now, derived from the snapshot and the clock.
function view(snap, nowMs, arabic) {
    if (isStale(snap, nowMs))
        return { state: "offline", title: "Sahib", text: snap ? "Not running" : "Waiting for Sahib", phase: "quiet" }
    var label = function (m) { return arabic && m.nameAr ? m.nameAr : m.name }
    if (snap.entered && nowMs - snap.entered.at < 600000 && nowMs >= snap.entered.at)
        return { state: "entered", title: label(snap.entered), text: countdown(0, label(snap.entered)), clock: snap.entered.clock, phase: "entered" }
    if (!snap.next)
        return { state: "none", title: "Sahib", text: "No schedule", phase: "quiet" }
    var remaining = snap.next.at - nowMs
    var phase = remaining <= (snap.leadMinutes || 10) * 60000 ? "approaching" : "quiet"
    if (remaining <= 0)
        return { state: "entered", title: label(snap.next), text: countdown(0, label(snap.next)), clock: snap.next.clock, phase: "entered" }
    return { state: "next", title: label(snap.next), text: countdown(remaining), clock: snap.next.clock, phase: phase }
}

function progressText(a) {
    return a ? a.done + " / " + a.total : "-"
}
