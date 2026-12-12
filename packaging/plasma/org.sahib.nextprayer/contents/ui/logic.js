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

// ── Panel widget v2 (Awqat-style layouts, formats, near-prayer highlight) ──────────────────────────

// Seconds policy: "always", "never" or "last10" (seconds only in the last 10 minutes).
// "follow" uses the Sahib setting: shown -> "always", hidden -> "last10" (the app's own rule).
function secondsPolicy(setting, snap) {
    if (setting === "always" || setting === "never" || setting === "last10")
        return setting
    return snap && snap.showSeconds === false ? "last10" : "always"
}

function pad2(n) { return (n < 10 ? "0" : "") + n }

function units(ar) {
    return ar ? { h: "س", m: "د", s: "ث", now: "الآن" } : { h: "h", m: "min", s: "s", now: "Now" }
}

// Time left before a prayer. format: "digital" (01:23:45), "words" (1 h 23 min), "minutes" (83 min).
// Never reads 0 before the prayer: seconds round up, and without seconds the minutes round up.
function formatLeft(ms, format, seconds, ar) {
    var u = units(ar)
    if (!isFinite(ms) || ms <= 0)
        return u.now
    var secs = Math.ceil(ms / 1000)
    var withSecs = seconds === "always" || (seconds === "last10" && secs < 600)
    if (!withSecs) {
        var mins = Math.ceil(secs / 60), h = Math.floor(mins / 60), m = mins % 60
        if (format === "words")
            return h > 0 ? h + " " + u.h + (m ? " " + m + " " + u.m : "") : m + " " + u.m
        if (format === "minutes")
            return mins + " " + u.m
        return pad2(h) + ":" + pad2(m)
    }
    var hh = Math.floor(secs / 3600), mm = Math.floor((secs % 3600) / 60), ss = secs % 60
    if (format === "words") {
        if (hh > 0) return hh + " " + u.h + (mm ? " " + mm + " " + u.m : "")
        if (mm > 0) return mm + " " + u.m + " " + pad2(ss) + " " + u.s
        return ss + " " + u.s
    }
    if (format === "minutes")
        return secs < 60 ? ss + " " + u.s : Math.floor(secs / 60) + " " + u.m + " " + pad2(ss) + " " + u.s
    if (secs >= 600)
        return pad2(hh) + ":" + pad2(mm) + ":" + pad2(ss)
    return secs >= 60 ? mm + ":" + pad2(ss) : secs + u.s
}

// Time since a prayer began, prefixed with "+".
function formatSince(ms, format, seconds, ar) {
    var u = units(ar)
    var secs = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60)
    if (seconds === "never" || format !== "digital") {
        var mins = Math.max(1, Math.floor(secs / 60))
        if (format === "digital")
            return "+" + pad2(Math.floor(mins / 60)) + ":" + pad2(mins % 60)
        return "+" + mins + " " + u.m
    }
    return "+" + (h > 0 ? pad2(h) + ":" + pad2(m) : m) + ":" + pad2(secs % 60)
}

// The prayer that began most recently, within `windowMin` minutes (Sunrise excluded).
function lastEntered(snap, nowMs, windowMin) {
    if (windowMin <= 0)
        return null
    var best = null
    var list = (snap.today && snap.today.prayers) || []
    if (snap.entered) list = list.concat([snap.entered])
    for (var i = 0; i < list.length; i++) {
        var p = list[i]
        if (p.name === "Sunrise" || p.at > nowMs || nowMs - p.at >= windowMin * 60000) continue
        if (!best || p.at > best.at) best = p
    }
    return best
}

// Everything the panel shows. cfg: { format, seconds, labelStyle ("after" | "in" | "none"),
// leadMinutes (0 = Sahib's), blinkMinutes (0 = off), elapsedMinutes (0 = off) }.
// Returns { state, name, clock, label, value, phase ("quiet" | "approaching" | "entered"), blink }.
function model(snap, nowMs, cfg) {
    var ar = !!snap && snap.language === "ar"
    if (isStale(snap, nowMs))
        return { state: "offline", name: "Sahib", clock: "", label: "", value: snap ? "Not running" : "Waiting for Sahib", phase: "quiet", blink: false }
    var seconds = secondsPolicy(cfg.seconds, snap)
    var nameOf = function (m) { return ar && m.nameAr ? m.nameAr : m.name }
    var labels = cfg.labelStyle === "none" ? ["", ""]
        : cfg.labelStyle === "in" ? (ar ? ["متبقي", "منذ"] : ["In", "Since"])
        : (ar ? ["بعد", "منذ"] : ["After", "Since"])
    var entered = lastEntered(snap, nowMs, cfg.elapsedMinutes === undefined ? 10 : cfg.elapsedMinutes)
    if (entered) {
        var since = nowMs - entered.at
        return { state: "entered", name: nameOf(entered), clock: entered.clock,
                 label: since < 60000 ? "" : labels[1], value: since < 60000 ? units(ar).now : formatSince(since, cfg.format, seconds, ar),
                 phase: "entered", blink: false }
    }
    if (!snap.next)
        return { state: "none", name: "Sahib", clock: "", label: "", value: "No schedule", phase: "quiet", blink: false }
    var left = snap.next.at - nowMs
    if (left <= 0)
        return { state: "entered", name: nameOf(snap.next), clock: snap.next.clock, label: "", value: units(ar).now, phase: "entered", blink: false }
    var lead = cfg.leadMinutes > 0 ? cfg.leadMinutes : (snap.leadMinutes || 10)
    return { state: "next", name: nameOf(snap.next), clock: snap.next.clock, label: labels[0],
             value: formatLeft(left, cfg.format, seconds, ar),
             phase: left <= lead * 60000 ? "approaching" : "quiet",
             blink: cfg.blinkMinutes > 0 && left <= cfg.blinkMinutes * 60000 }
}

// Compact layout: which pair to show. "countdown", "time" or "alternate" (swaps every `period` s);
// near a prayer and after it begins, the countdown side always wins.
function compactSide(m, shows, nowMs, period) {
    if (m.state !== "next" || m.phase !== "quiet" || shows === "countdown")
        return "countdown"
    if (shows === "time")
        return "time"
    return Math.floor(nowMs / (Math.max(2, period || 5) * 1000)) % 2 === 0 ? "countdown" : "time"
}

// Single-line text for the line layout: "countdown" (Asr in 1:23:45), "time" (Asr 15:30),
// "both" (Asr 15:30 · in 1:23:45) or "countdownOnly". The In/After/Since word comes from the label setting.
function lineText(m, style) {
    if (m.state === "offline" || m.state === "none")
        return { name: m.name, text: m.value }
    // "since 00:10" says it all, so the "+" goes when the word is there.
    var timed = m.label ? m.label.toLowerCase() + " " + m.value.replace(/^\+/, "") : m.value
    if (m.state === "entered")
        return { name: m.name, text: timed }
    if (style === "time") return { name: m.name, text: m.clock }
    if (style === "both") return { name: m.name, text: m.clock + " · " + timed }
    if (style === "countdownOnly") return { name: "", text: m.value }
    return { name: m.name, text: timed }
}

// Milliseconds until anything the panel shows can change, so the widget wakes only then: every second
// while seconds are on screen, otherwise at the next whole-minute step of the countdown or elapsed time,
// the alternate-layout swap or the moment the snapshot goes stale. At most 60 s. `period` is the
// alternate swap in seconds (0 = not alternating).
function nextTickMs(snap, nowMs, cfg, period) {
    var MIN = 60000, SLACK = 15
    if (isStale(snap, nowMs))
        return MIN
    var seconds = secondsPolicy(cfg.seconds, snap)
    var stepIn = function (ms, step) { return ms - (Math.ceil(ms / step) - 1) * step }   // until ceil(ms/step) drops
    var stepSince = function (ms, step) { return step - (((ms % step) + step) % step) }  // until floor(ms/step) rises
    var cands = [snap.updatedAt + 150001 - nowMs]
    var left = snap.next ? snap.next.at - nowMs : -1
    if (left > 0)
        cands.push(stepIn(left, MIN))
    var m = model(snap, nowMs, cfg)
    if (m.state === "next") {
        var withSecs = seconds === "always" || (seconds === "last10" && left <= 600000)
        if (withSecs && !(cfg.format === "words" && left > 3600000))
            cands.push(stepIn(left, 1000))
        else if (withSecs)
            cands.push(stepIn(left + 1000, MIN))  // "1 h 23 min" from whole seconds: flips 1 s before the minute
        if (period > 0 && m.phase === "quiet")
            cands.push(stepSince(nowMs, period * 1000))
    } else if (m.state === "entered") {
        var e = lastEntered(snap, nowMs, cfg.elapsedMinutes === undefined ? 10 : cfg.elapsedMinutes)
        if (e) {
            var since = nowMs - e.at
            if (since >= 60000 && seconds !== "never" && cfg.format === "digital")
                cands.push(stepSince(since, 1000))
            cands.push(stepSince(since, MIN))
        }
    }
    var best = MIN
    for (var i = 0; i < cands.length; i++)
        if (cands[i] > 0 && cands[i] < best) best = cands[i]
    return Math.max(50, Math.min(MIN, best + SLACK))
}
