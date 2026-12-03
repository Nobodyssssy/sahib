// Visual check of the Plasma panel widget without installing it: every layout x state on panel-sized strips.
// Run: /usr/lib/qt6/bin/qmlscene tools/qa/plasmoid-preview.qml   (optional: -- --h=36 for a thinner panel)
import QtQuick
import QtQuick.Layouts
import QtQuick.Window
import org.kde.kirigami as Kirigami
import "../../packaging/plasma/org.sahib.nextprayer/contents/ui"
import "../../packaging/plasma/org.sahib.nextprayer/contents/ui/logic.js" as Logic

Window {
    id: win
    visible: true
    title: "Sahib widget preview"
    width: 1180
    height: grid.implicitHeight + 40
    color: "#1b1e23"

    readonly property double t0: 1800000000000
    readonly property string highlight: Qt.application.arguments.find(a => a.startsWith("--hl="))?.slice(5) || "edge"
    readonly property int panel: Number(Qt.application.arguments.find(a => a.startsWith("--h="))?.slice(4) || 44)
    function snap(now, extra) {
        const s = { version: 1, updatedAt: now - 1000, leadMinutes: 10, showSeconds: true, language: "en",
                    next: { name: "Asr", nameAr: "العصر", at: t0, clock: "15:30" },
                    today: { prayers: [{ name: "Dhuhr", at: t0 - 200 * 60000, clock: "12:10" }, { name: "Asr", at: t0, clock: "15:30" }] } }
        return Object.assign(s, extra || {})
    }
    readonly property var states: [
        ["quiet 1h 2m", t0 - 3725000, {}],
        ["near 8 min", t0 - 8 * 60000 - 5000, {}],
        ["blink 2 min", t0 - 125000, {}],
        ["last 40 s", t0 - 40000, {}],
        ["entered 3 min", t0 + 185000, {}],
        ["arabic near", t0 - 8 * 60000, { language: "ar" }],
        ["offline", t0, { updatedAt: t0 - 999999 }]
    ]
    readonly property var columns: [
        ["Regular", "regular", "countdown", { format: "digital", seconds: "always" }],
        ["Compact", "compact", "countdown", { format: "digital", seconds: "always" }],
        ["Compact (time side)", "compact", "time", { format: "digital", seconds: "always" }],
        ["Regular, no seconds", "regular", "countdown", { format: "digital", seconds: "never" }],
        ["Regular, words", "regular", "countdown", { format: "words", seconds: "last10" }],
        ["Line", "line", "countdown", { format: "digital", seconds: "always" }]
    ]

    GridLayout {
        id: grid
        x: 20; y: 20
        columns: win.columns.length + 1
        columnSpacing: 10
        rowSpacing: 10
        Text { text: ""; color: "white" }
        Repeater { model: win.columns; Text { required property var modelData; text: modelData[0]; color: "#aab"; font.pixelSize: 12 } }
        Repeater {
            model: win.states.length * (win.columns.length + 1)
            delegate: Loader {
                required property int index
                readonly property int row: Math.floor(index / (win.columns.length + 1))
                readonly property int col: index % (win.columns.length + 1) - 1
                sourceComponent: col < 0 ? label : cell
                Component { id: label; Text { text: win.states[row][0]; color: "#aab"; font.pixelSize: 12; width: 90 } }
                Component {
                    id: cell
                    Rectangle {
                        readonly property var st: win.states[row]
                        readonly property var c: win.columns[col]
                        readonly property var cfg: Object.assign({ labelStyle: "after", leadMinutes: 0, blinkMinutes: 3, elapsedMinutes: 10 }, c[3])
                        readonly property var m: Logic.model(win.snap(st[1], st[2]), st[1], cfg)
                        color: "#2a2e36"
                        width: Math.max(140, v.implicitWidth + 12)
                        height: win.panel
                        CompactView {
                            id: v
                            anchors.centerIn: parent
                            height: parent.height
                            width: implicitWidth
                            model: parent.m
                            layoutMode: parent.c[1]
                            compactSide: Logic.compactSide(parent.m, parent.c[2], 0, 5)
                            line: Logic.lineText(parent.m, "countdown")
                            highlightStyle: win.highlight
                            blinkPattern: "heartbeat"
                            rtl: parent.st[2].language === "ar"
                        }
                    }
                }
            }
        }
    }
}
