import QtQuick
import QtQuick.Layouts
import org.kde.plasma.plasmoid
import org.kde.plasma.core as PlasmaCore
import org.kde.plasma.components as PlasmaComponents
import org.kde.plasma.plasma5support as P5Support
import org.kde.kirigami as Kirigami
import QtCore
import Qt.labs.folderlistmodel
import "logic.js" as Logic

PlasmoidItem {
    id: root

    property var snap: null
    property double nowMs: Date.now()
    readonly property var cfg: ({
        format: Plasmoid.configuration.timeFormat,
        seconds: Plasmoid.configuration.seconds,
        labelStyle: Plasmoid.configuration.labelStyle,
        leadMinutes: Plasmoid.configuration.leadMinutes,
        blinkMinutes: Plasmoid.configuration.blinkMinutes,
        elapsedMinutes: Plasmoid.configuration.elapsedMinutes
    })
    readonly property var current: Logic.model(snap, nowMs, cfg)
    readonly property bool arabic: !!snap && snap.language === "ar"
    readonly property string readCommand: "cat \"${XDG_DATA_HOME:-$HOME/.local/share}/sahib/widget-state.json\" 2>/dev/null"
    readonly property color approachColor: Plasmoid.configuration.customColors ? Plasmoid.configuration.approachColor : Kirigami.Theme.neutralTextColor
    readonly property color enteredColor: Plasmoid.configuration.customColors ? Plasmoid.configuration.enteredColor : Kirigami.Theme.positiveTextColor
    readonly property color accentColor: current.phase === "entered" ? enteredColor
        : current.phase === "approaching" ? approachColor : "transparent"
    readonly property bool vertical: Plasmoid.formFactor === PlasmaCore.Types.Vertical
    // "auto": the bar sits on the edge facing the screen (bottom on a top panel, top on a bottom panel).
    readonly property string barEdge: Plasmoid.configuration.highlightEdge !== "auto" ? Plasmoid.configuration.highlightEdge
        : Plasmoid.location === PlasmaCore.Types.BottomEdge ? "top" : "bottom"

    preferredRepresentation: compactRepresentation
    toolTipMainText: current.state === "next" || current.state === "entered"
        ? current.name + " " + current.clock + " \u00b7 " + (current.label ? current.label + " " : "") + current.value : "Sahib"
    toolTipSubText: snap && current.state !== "offline"
        ? "Morning " + Logic.progressText(snap.adhkar && snap.adhkar.morning) + "   Evening " + Logic.progressText(snap.adhkar && snap.adhkar.evening)
        : current.value

    function openSahib() {
        launcher.connectSource("sahib-desktop >/dev/null 2>&1 &")
    }
    // The same prayer panel Windows shows (timetable, practice, timer); a second call hides it.
    function togglePanel() {
        launcher.connectSource("sahib-desktop --widget >/dev/null 2>&1 &")
    }
    // The pointer is on the widget: Sahib builds the panel page now, so the click shows it at once.
    // Only while Sahib runs (never starts it), at most once a minute.
    property double lastWarm: 0
    function warmPanel() {
        const now = Date.now()
        if (Logic.isStale(root.snap, now) || now - lastWarm < 60000)
            return
        lastWarm = now
        launcher.connectSource("sahib-desktop --widget-warm >/dev/null 2>&1 &")
    }
    // Morning / evening adhkar or the tasbih in Sahib's floating window ("adhkar:sabah", "adhkar:masaa", "tasbih").
    function openFloat(kind) {
        launcher.connectSource("sahib-desktop --float=" + kind + " >/dev/null 2>&1 &")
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
        },
        PlasmaCore.Action {
            text: "Morning adhkar"
            icon.name: "weather-clear"
            onTriggered: root.openFloat("adhkar:sabah")
        },
        PlasmaCore.Action {
            text: "Evening adhkar"
            icon.name: "weather-clear-night"
            onTriggered: root.openFloat("adhkar:masaa")
        },
        PlasmaCore.Action {
            text: "Tasbih"
            icon.name: "view-refresh"
            onTriggered: root.openFloat("tasbih")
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

    // One timer that wakes when the panel text can next change (Logic.nextTickMs): every second only
    // while seconds are shown, otherwise on the minute step. No per-second work when nothing changes.
    function tick() {
        root.nowMs = Date.now()
        ticker.interval = Logic.nextTickMs(root.snap, root.nowMs, root.cfg,
            Plasmoid.configuration.compactShows === "alternate" && Plasmoid.configuration.layout === "compact"
                ? Math.max(2, Plasmoid.configuration.alternateSeconds) : 0)
        ticker.restart()
    }
    onSnapChanged: tick()
    Connections {
        target: Plasmoid.configuration
        function onValueChanged() { root.tick() }
    }
    Timer {
        id: ticker
        repeat: false
        onTriggered: root.tick()
    }
    Component.onCompleted: tick()

    // The snapshot is read when the file changes (watcher below); this is only a 60 s safety net.
    Timer {
        interval: 60000
        repeat: true
        running: true
        triggeredOnStart: true
        onTriggered: reader.connectSource(root.readCommand)
    }

    // The app replaces widget-state.json atomically (temp + rename) on every change and on its 60 s
    // heartbeat; the folder watcher (inotify) sees that, so the widget reads it only then.
    FolderListModel {
        folder: StandardPaths.writableLocation(StandardPaths.GenericDataLocation) + "/sahib"
        nameFilters: ["widget-state.json"]
        showDirs: false
        onDataChanged: reader.connectSource(root.readCommand)
        onRowsInserted: reader.connectSource(root.readCommand)
    }

    compactRepresentation: MouseArea {
        id: compact
        Layout.minimumWidth: root.vertical ? -1 : view.implicitWidth
        Layout.preferredWidth: root.vertical ? -1 : view.implicitWidth
        Layout.minimumHeight: root.vertical ? view.implicitHeight : -1
        Layout.preferredHeight: root.vertical ? view.implicitHeight : -1
        acceptedButtons: Qt.LeftButton | Qt.MiddleButton
        hoverEnabled: true
        onContainsMouseChanged: if (containsMouse) root.warmPanel()
        // On press, not click: a click whose pointer moves a little before release (or a light tap
        // on a touchpad) was lost, so the widget felt like it needed a harder click.
        onPressed: mouse => {
            if (mouse.button === Qt.MiddleButton)
                root.openSahib()
            else
                root.togglePanel()
        }

        CompactView {
            id: view
            anchors.fill: parent
            model: root.current
            layoutMode: Plasmoid.configuration.layout
            compactSide: Logic.compactSide(root.current, Plasmoid.configuration.compactShows, root.nowMs, Plasmoid.configuration.alternateSeconds)
            line: Logic.lineText(root.current, Plasmoid.configuration.displayStyle)
            vertical: root.vertical
            rtl: root.arabic
            fontScale: Plasmoid.configuration.fontScale / 100
            boldName: Plasmoid.configuration.boldName
            highlightStyle: Plasmoid.configuration.highlightStyle
            highlightEdge: root.barEdge
            highlightThickness: Plasmoid.configuration.highlightThickness
            blinkStrength: Plasmoid.configuration.blinkStrength
            blinkPattern: Plasmoid.configuration.blinkPattern
            approachColor: root.approachColor
            enteredColor: root.enteredColor
        }
    }

    fullRepresentation: ColumnLayout {
        id: full
        spacing: Kirigami.Units.smallSpacing
        Layout.minimumWidth: Kirigami.Units.gridUnit * 16
        Layout.minimumHeight: Kirigami.Units.gridUnit * 18

        readonly property var rows: Logic.dayRows(root.snap, root.nowMs, root.arabic)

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
                text: root.current.name
            }
            Item { Layout.fillWidth: true }
            Kirigami.Heading {
                level: 2
                text: root.current.value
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
            text: root.current.state === "offline" ? root.current.value : "Prayer times load after Sahib syncs its schedule."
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
            visible: !!root.snap && root.current.state !== "offline"
            Layout.fillWidth: true
            PlasmaComponents.Button {
                text: "Morning"
                icon.name: "weather-clear"
                Layout.fillWidth: true
                onClicked: root.openFloat("adhkar:sabah")
            }
            PlasmaComponents.Button {
                text: "Evening"
                icon.name: "weather-clear-night"
                Layout.fillWidth: true
                onClicked: root.openFloat("adhkar:masaa")
            }
            PlasmaComponents.Button {
                text: "Tasbih"
                Layout.fillWidth: true
                onClicked: root.openFloat("tasbih")
            }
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
