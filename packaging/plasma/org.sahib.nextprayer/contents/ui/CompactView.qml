import QtQuick
import QtQuick.Layouts
import org.kde.plasma.components as PlasmaComponents
import org.kde.kirigami as Kirigami

// The panel text. Pure view: everything comes in through properties, so tools/qa/plasmoid-preview.qml can
// render every layout and state side by side.
Item {
    id: view

    // Logic.model(...) result: { state, name, clock, label, value, phase, blink }
    property var model: ({ state: "offline", name: "Sahib", clock: "", label: "", value: "", phase: "quiet", blink: false })
    property string layoutMode: "regular"   // "regular" | "compact" | "line"
    property string compactSide: "countdown" // compact layout: "countdown" | "time"
    property var line: ({ name: "", text: "" }) // line layout: Logic.lineText(...)
    property bool vertical: false            // vertical panel: stack and shrink
    property bool rtl: false                 // Arabic: mirror the columns
    LayoutMirroring.enabled: rtl
    LayoutMirroring.childrenInherit: true
    property real fontScale: 1.0
    property bool boldName: true
    property string highlightStyle: "edge"   // "edge" | "outline" | "dot" | "none"
    property string highlightEdge: "bottom"  // "bottom" | "top" | "left"
    property int highlightThickness: 3
    property string blinkStrength: "subtle"  // "subtle" | "normal"
    property string blinkPattern: "fade"     // "fade" | "heartbeat"
    property color approachColor: Kirigami.Theme.neutralTextColor
    property color enteredColor: Kirigami.Theme.positiveTextColor

    property real pulse: 1.0                 // highlight opacity, driven by the blink animations
    // Plasma's "instant" animation speed means reduced motion: steady highlight, no blink.
    readonly property bool blinking: model.blink && active && highlightStyle !== "none" && Kirigami.Units.longDuration > 0
    readonly property real dim: blinkStrength === "normal" ? 0.1 : 0.35
    readonly property bool active: model.phase === "approaching" || model.phase === "entered"
    readonly property color accent: model.phase === "entered" ? enteredColor : approachColor
    readonly property bool twoLines: layoutMode !== "line" || vertical
    // Two lines must fit the panel thickness; a single line uses the normal panel font size.
    readonly property real basePx: Kirigami.Theme.defaultFont.pixelSize > 0 ? Kirigami.Theme.defaultFont.pixelSize
        : Math.round(Kirigami.Theme.defaultFont.pointSize * 4 / 3)
    readonly property real textPx: Math.max(8, Math.round((twoLines && !vertical && height > 0
        ? Math.min(basePx, (height - 6) / 2.35) : basePx) * fontScale))

    implicitWidth: content.implicitWidth + (highlightStyle === "dot" && !vertical ? dot.width + 4 : 0) + Kirigami.Units.smallSpacing * 2
    implicitHeight: content.implicitHeight + Kirigami.Units.smallSpacing

    component Line: PlasmaComponents.Label {
        font.pixelSize: view.textPx
        font.features: { "tnum": 1 }
        horizontalAlignment: view.vertical ? Text.AlignHCenter : Text.AlignLeft
        Layout.alignment: view.vertical ? Qt.AlignHCenter : Qt.AlignLeft
        lineHeight: 1.0
        visible: text.length > 0
    }

    Rectangle {
        id: dot
        opacity: view.pulse
        visible: view.highlightStyle === "dot" && view.active
        width: Math.max(5, Math.round(view.textPx * 0.45))
        height: width
        radius: width / 2
        color: view.accent
        anchors.verticalCenter: content.verticalCenter
        anchors.right: content.left
        anchors.rightMargin: 4
    }

    GridLayout {
        id: content
        anchors.centerIn: parent
        anchors.horizontalCenterOffset: view.highlightStyle === "dot" && !view.vertical ? (dot.width + 4) / 2 : 0
        flow: view.vertical ? GridLayout.TopToBottom : GridLayout.LeftToRight
        // A single line reads as one phrase ("Isha in 01:27"), so its words sit closer.
        columnSpacing: view.layoutMode === "line" ? Kirigami.Units.smallSpacing : Kirigami.Units.largeSpacing
        rowSpacing: 0

        // Regular: [name / prayer time] [After / time left]
        ColumnLayout {
            visible: view.layoutMode === "regular"
            spacing: 0
            Line { text: view.model.name; font.weight: view.boldName ? Font.DemiBold : Font.Normal }
            Line { text: view.model.clock; opacity: 0.85 }
        }
        ColumnLayout {
            visible: view.layoutMode === "regular"
            spacing: 0
            Line { text: view.model.label || (view.model.state === "next" || view.model.state === "entered" ? " " : ""); opacity: 0.85 }
            Line { text: view.model.value; font.weight: view.active ? Font.DemiBold : Font.Normal }
        }

        // Compact: one column, either [name / prayer time] or [After / time left]
        ColumnLayout {
            visible: view.layoutMode === "compact"
            spacing: 0
            Line {
                text: view.compactSide === "time" ? view.model.name : (view.model.label || view.model.name)
                font.weight: view.compactSide === "time" && view.boldName ? Font.DemiBold : Font.Normal
                opacity: view.compactSide === "time" ? 1 : 0.85
            }
            Line {
                text: view.compactSide === "time" ? view.model.clock : view.model.value
                font.weight: view.compactSide !== "time" && view.active ? Font.DemiBold : Font.Normal
            }
        }

        // Single line (stacked on a vertical panel)
        Line {
            visible: view.layoutMode === "line"
            text: view.line.name
            font.weight: view.boldName ? Font.DemiBold : Font.Normal
        }
        Line {
            visible: view.layoutMode === "line"
            text: view.line.text
        }
    }

    // Near-prayer highlight: a thin bar on one edge, never a filled background.
    Rectangle {
        id: edge
        opacity: view.pulse
        visible: view.highlightStyle === "edge" && view.active
        color: view.accent
        radius: Math.min(width, height) / 2
        readonly property bool side: view.highlightEdge === "left"
        width: side ? view.highlightThickness : content.width + Kirigami.Units.smallSpacing * 2
        height: side ? content.height : view.highlightThickness
        x: side ? Math.max(0, content.x - view.highlightThickness - 4) : content.x - Kirigami.Units.smallSpacing
        // Just outside the text, kept inside the item (in a panel this is the panel edge).
        y: side ? content.y : (view.highlightEdge === "top" ? Math.max(0, content.y - height - 2)
            : Math.min(view.height - height, content.y + content.height + 2))
    }

    // "outline": a border and faint fill around the whole widget.
    Rectangle {
        anchors.fill: parent
        anchors.margins: 1
        visible: view.highlightStyle === "outline" && view.active
        opacity: view.pulse
        radius: Kirigami.Units.cornerRadius
        color: Qt.alpha(view.accent, 0.14)
        border.color: view.accent
        border.width: Math.max(1, Math.min(3, view.highlightThickness))
    }

    // Blink in the last minutes: only the highlight changes, and nothing runs otherwise.
    SequentialAnimation {
        running: view.blinking && view.blinkPattern !== "heartbeat"
        loops: Animation.Infinite
        onRunningChanged: if (!running) view.pulse = 1
        NumberAnimation { target: view; property: "pulse"; to: view.dim; duration: 700; easing.type: Easing.InOutSine }
        NumberAnimation { target: view; property: "pulse"; to: 1; duration: 700; easing.type: Easing.InOutSine }
    }
    // Heartbeat: two quick pulses, then a rest.
    SequentialAnimation {
        running: view.blinking && view.blinkPattern === "heartbeat"
        loops: Animation.Infinite
        onRunningChanged: if (!running) view.pulse = 1
        NumberAnimation { target: view; property: "pulse"; to: view.dim; duration: 120 }
        NumberAnimation { target: view; property: "pulse"; to: 1; duration: 120 }
        NumberAnimation { target: view; property: "pulse"; to: view.dim; duration: 120 }
        NumberAnimation { target: view; property: "pulse"; to: 1; duration: 120 }
        PauseAnimation { duration: 600 }
    }
}
