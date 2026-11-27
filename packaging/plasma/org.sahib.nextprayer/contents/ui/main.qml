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

    Plasmoid.contextualActions: [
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
        hoverEnabled: true
        onClicked: root.openSahib()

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
                text: root.current.state === "next" ? root.current.title : (root.current.state === "entered" ? "" : "Sahib")
                visible: text.length > 0
                font.weight: Font.DemiBold
            }
            PlasmaComponents.Label {
                text: root.current.text
                font.features: { "tnum": 1 }
            }
        }
    }

    fullRepresentation: ColumnLayout {
        spacing: Kirigami.Units.smallSpacing
        Layout.minimumWidth: Kirigami.Units.gridUnit * 14

        RowLayout {
            Rectangle {
                visible: root.current.phase !== "quiet"
                implicitWidth: Kirigami.Units.smallSpacing * 2
                implicitHeight: implicitWidth
                radius: implicitWidth / 2
                color: root.accentColor
            }
            Kirigami.Heading {
                level: 2
                text: root.current.title + (root.current.clock ? "  " + root.current.clock : "")
            }
        }
        PlasmaComponents.Label {
            text: root.current.text
            font.pointSize: Kirigami.Theme.defaultFont.pointSize * 2
            font.features: { "tnum": 1 }
        }
        PlasmaComponents.Label {
            visible: !!root.snap && root.current.state !== "offline"
            text: "Morning adhkar  " + Logic.progressText(root.snap && root.snap.adhkar && root.snap.adhkar.morning)
        }
        PlasmaComponents.Label {
            visible: !!root.snap && root.current.state !== "offline"
            text: "Evening adhkar  " + Logic.progressText(root.snap && root.snap.adhkar && root.snap.adhkar.evening)
        }
        PlasmaComponents.Button {
            text: "Open Sahib"
            icon.name: "window-new"
            onClicked: root.openSahib()
        }
    }
}
