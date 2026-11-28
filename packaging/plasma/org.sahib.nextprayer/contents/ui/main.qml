import QtQuick
import QtQuick.Layouts
import org.kde.plasma.plasmoid
import org.kde.plasma.core as PlasmaCore
import org.kde.plasma.components as PlasmaComponents
import org.kde.plasma.plasma5support as P5Support
import org.kde.kirigami as Kirigami
import "logic.js" as Logic

PlasmoidItem {
    id: root

    property var snap: null
    property double nowMs: Date.now()
    readonly property var current: Logic.view(snap, nowMs, false)
    readonly property var compactText: Logic.compact(current, Plasmoid.configuration.displayStyle)
    readonly property string readCommand: "cat \"${XDG_DATA_HOME:-$HOME/.local/share}/sahib/widget-state.json\" 2>/dev/null"
    readonly property color accentColor: current.phase === "entered" ? Kirigami.Theme.positiveTextColor
        : current.phase === "approaching" ? Kirigami.Theme.neutralTextColor : "transparent"

    preferredRepresentation: compactRepresentation
    toolTipMainText: current.state === "next" || current.state === "entered" ? current.title + " \u00b7 " + current.text : "Sahib"
    toolTipSubText: snap && current.state !== "offline"
        ? "Morning " + Logic.progressText(snap.adhkar && snap.adhkar.morning) + "   Evening " + Logic.progressText(snap.adhkar && snap.adhkar.evening)
        : current.text

    function openSahib() {
        launcher.connectSource("sahib-desktop >/dev/null 2>&1 &")
    }
    // The same prayer panel Windows shows (timetable, practice, timer); a second call hides it.
    function togglePanel() {
        launcher.connectSource("sahib-desktop --widget >/dev/null 2>&1 &")
    }

    Plasmoid.contextualActions: [
        PlasmaCore.Action {
            text: "Prayer panel"
            icon.name: "view-calendar-time-spent"
            onTriggered: root.togglePanel()
        },
        PlasmaCore.Action {
            text: "Open Sahib"
            icon.name: "window-new"
            onTriggered: root.openSahib()
        }
    ]

    P5Support.DataSource {
        id: reader
        engine: "executable"
        connectedSources: []
        onNewData: (source, data) => {
            root.snap = Logic.parse(data["stdout"] || "")
            disconnectSource(source)
        }
    }
    P5Support.DataSource {
        id: launcher
        engine: "executable"
        connectedSources: []
        onNewData: (source, data) => disconnectSource(source)
    }

    Timer {
        interval: 1000
        repeat: true
        running: true
        triggeredOnStart: true
        property int ticks: 0
        onTriggered: {
            root.nowMs = Date.now()
            if (ticks++ % 2 === 0)
                reader.connectSource(root.readCommand)
        }
    }

    compactRepresentation: MouseArea {
        id: compact
        Layout.minimumWidth: row.implicitWidth + Kirigami.Units.largeSpacing
        Layout.preferredWidth: row.implicitWidth + Kirigami.Units.largeSpacing
        acceptedButtons: Qt.LeftButton | Qt.MiddleButton
        hoverEnabled: true
        onClicked: mouse => {
            if (mouse.button === Qt.MiddleButton)
                root.openSahib()
            else
                root.togglePanel()
        }

        RowLayout {
            id: row
            anchors.centerIn: parent
            spacing: Kirigami.Units.smallSpacing

            Rectangle {
                visible: root.current.phase !== "quiet"
                implicitWidth: Kirigami.Units.smallSpacing * 2
                implicitHeight: implicitWidth
                radius: implicitWidth / 2
                color: root.accentColor
            }
            PlasmaComponents.Label {
                text: root.compactText.name
                visible: text.length > 0
                font.weight: Font.DemiBold
            }
            PlasmaComponents.Label {
                text: root.compactText.text
                font.features: { "tnum": 1 }
            }
        }
    }

    fullRepresentation: ColumnLayout {
        id: full
        spacing: Kirigami.Units.smallSpacing
        Layout.minimumWidth: Kirigami.Units.gridUnit * 16
        Layout.minimumHeight: Kirigami.Units.gridUnit * 18

        readonly property var rows: Logic.dayRows(root.snap, root.nowMs, false)

        PlasmaComponents.Label {
            visible: !!root.snap && !!root.snap.today && root.current.state !== "offline"
            text: root.snap && root.snap.today ? root.snap.today.label + (root.snap.today.hijri ? "  \u00b7  " + root.snap.today.hijri : "") : ""
            opacity: 0.7
            elide: Text.ElideRight
            Layout.fillWidth: true
        }

        RowLayout {
            spacing: Kirigami.Units.smallSpacing
            Rectangle {
                visible: root.current.phase !== "quiet"
                implicitWidth: Kirigami.Units.smallSpacing * 2
                implicitHeight: implicitWidth
                radius: implicitWidth / 2
                color: root.accentColor
            }
            Kirigami.Heading {
                level: 2
                text: root.current.title
            }
            Item { Layout.fillWidth: true }
            Kirigami.Heading {
                level: 2
                text: root.current.text
                font.features: { "tnum": 1 }
            }
        }

        Kirigami.Separator { Layout.fillWidth: true }

        Repeater {
            model: full.rows
            delegate: Rectangle {
                required property var modelData
                Layout.fillWidth: true
                implicitHeight: dayRow.implicitHeight + Kirigami.Units.smallSpacing * 2
                radius: Kirigami.Units.cornerRadius
                color: modelData.status === "next" ? Qt.alpha(Kirigami.Theme.highlightColor, 0.18) : "transparent"
                opacity: modelData.status === "past" ? 0.55 : 1

                RowLayout {
                    id: dayRow
                    anchors.fill: parent
                    anchors.leftMargin: Kirigami.Units.largeSpacing
                    anchors.rightMargin: Kirigami.Units.largeSpacing
                    Rectangle {
                        implicitWidth: Kirigami.Units.smallSpacing * 2
                        implicitHeight: implicitWidth
                        radius: implicitWidth / 2
                        color: modelData.status === "current" ? Kirigami.Theme.positiveTextColor
                            : modelData.status === "next" ? Kirigami.Theme.highlightColor : "transparent"
                    }
                    PlasmaComponents.Label {
                        text: modelData.name
                        font.weight: modelData.status === "next" ? Font.Bold : Font.Normal
                        Layout.fillWidth: true
                    }
                    PlasmaComponents.Label {
                        text: modelData.clock
                        font.weight: modelData.status === "next" ? Font.Bold : Font.Normal
                        font.features: { "tnum": 1 }
                    }
                }
            }
        }

        PlasmaComponents.Label {
            visible: full.rows.length === 0
            text: root.current.state === "offline" ? root.current.text : "Prayer times load after Sahib syncs its schedule."
            wrapMode: Text.WordWrap
            Layout.fillWidth: true
            opacity: 0.7
        }

        Kirigami.Separator { Layout.fillWidth: true }

        PlasmaComponents.Label {
            visible: !!root.snap && root.current.state !== "offline"
            text: "Morning adhkar  " + Logic.progressText(root.snap && root.snap.adhkar && root.snap.adhkar.morning)
        }
        PlasmaComponents.ProgressBar {
            visible: !!root.snap && root.current.state !== "offline"
            Layout.fillWidth: true
            from: 0
            to: Math.max(1, root.snap && root.snap.adhkar ? root.snap.adhkar.morning.total : 1)
            value: root.snap && root.snap.adhkar ? root.snap.adhkar.morning.done : 0
        }
        PlasmaComponents.Label {
            visible: !!root.snap && root.current.state !== "offline"
            text: "Evening adhkar  " + Logic.progressText(root.snap && root.snap.adhkar && root.snap.adhkar.evening)
        }
        PlasmaComponents.ProgressBar {
            visible: !!root.snap && root.current.state !== "offline"
            Layout.fillWidth: true
            from: 0
            to: Math.max(1, root.snap && root.snap.adhkar ? root.snap.adhkar.evening.total : 1)
            value: root.snap && root.snap.adhkar ? root.snap.adhkar.evening.done : 0
        }

        RowLayout {
            Layout.alignment: Qt.AlignRight
            PlasmaComponents.Button {
                text: "Prayer panel"
                icon.name: "view-calendar-time-spent"
                onClicked: root.togglePanel()
            }
            PlasmaComponents.Button {
                text: "Open Sahib"
                icon.name: "window-new"
                onClicked: root.openSahib()
            }
        }
    }
}
