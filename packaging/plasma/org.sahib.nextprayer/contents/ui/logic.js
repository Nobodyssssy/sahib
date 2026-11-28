.pragma library

// Countdown text. Mirrors formatCountdownDisplay in js/prayer.js: seconds round up, never "00:00" before T.
// showSeconds=false: whole minutes (rounded up), "HH:MM" from one hour, "N min" below.
function countdown(remainingMs, name, showSeconds) {
    if (!isFinite(remainingMs) || remainingMs <= 0)
        return name ? "Now \u00b7 " + name : "Now"
    var p = function (n) { return (n < 10 ? "0" : "") + n }
    var secs = Math.ceil(remainingMs / 1000)
    if (showSeconds === false) {
        var mins = Math.ceil(secs / 60)
        if (mins >= 60)
            return p(Math.floor(mins / 60)) + ":" + p(mins % 60)
        return mins + " min"
    }
    var h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60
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

// "+m:ss" / "+HH:MM:SS" elapsed since a prayer began ("+N min" without seconds).
function elapsed(ms, showSeconds) {
    var secs = Math.max(0, Math.floor(ms / 1000))
    var h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = secs % 60
    var p = function (n) { return (n < 10 ? "0" : "") + n }
    if (showSeconds === false)
        return "+" + (h > 0 ? p(h) + ":" + p(m) : Math.max(1, m) + " min")
    return "+" + (h > 0 ? p(h) + ":" + p(m) : m) + ":" + p(s)
}

// What the panel shows right now, derived from the snapshot and the clock.
// First minute after a prayer begins: "Now"; until 10 minutes after: "+m:ss"; otherwise the next countdown.
function view(snap, nowMs, arabic) {
    if (isStale(snap, nowMs))
        return { state: "offline", title: "Sahib", text: snap ? "Not running" : "Waiting for Sahib", phase: "quiet" }
    var label = function (m) { return arabic && m.nameAr ? m.nameAr : m.name }
    if (snap.entered && nowMs >= snap.entered.at && nowMs - snap.entered.at < 600000) {
        var since = nowMs - snap.entered.at
        return { state: "entered", title: label(snap.entered), text: since < 60000 ? "Now" : elapsed(since, snap.showSeconds), clock: snap.entered.clock, phase: "entered" }
    }
    if (!snap.next)
        return { state: "none", title: "Sahib", text: "No schedule", phase: "quiet" }
    var remaining = snap.next.at - nowMs
    if (remaining <= 0)
        return { state: "entered", title: label(snap.next), text: "Now", clock: snap.next.clock, phase: "entered" }
    var phase = remaining <= (snap.leadMinutes || 10) * 60000 ? "approaching" : "quiet"
    return { state: "next", title: label(snap.next), text: countdown(remaining, "", snap.showSeconds), clock: snap.next.clock, phase: phase }
}

// Rows for the day list: each prayer with status "past", "current" (latest begun) or "next".
function dayRows(snap, nowMs, arabic) {
    if (!snap || !snap.today || !snap.today.prayers)
        return []
    var list = snap.today.prayers
    var nextIdx = -1, currentIdx = -1
    for (var i = 0; i < list.length; i++) {
        if (list[i].at > nowMs) { nextIdx = i; break }
        if (list[i].name !== "Sunrise") currentIdx = i
    }
    return list.map(function (p, i) {
        return { name: arabic && p.nameAr ? p.nameAr : p.name, clock: p.clock,
                 status: i === nextIdx ? "next" : (i === currentIdx ? "current" : (p.at <= nowMs ? "past" : "later")) }
    })
}

function progressText(a) {
    return a ? a.done + " / " + a.total : "-"
}

// Panel text for a display style: "countdown" (Asr 1:23:45), "time" (Asr 15:30),
// "both" (Asr 15:30 \u00b7 1:23:45) or "countdownOnly" (1:23:45). Entered/offline states ignore the style.
function compact(v, style) {
    if (v.state !== "next")
        return { name: v.state === "entered" ? v.title : "Sahib", text: v.text }
    if (style === "time")
        return { name: v.title, text: v.clock }
    if (style === "both")
        return { name: v.title, text: v.clock + " \u00b7 " + v.text }
    if (style === "countdownOnly")
        return { name: "", text: v.text }
    return { name: v.title, text: v.text }
}
