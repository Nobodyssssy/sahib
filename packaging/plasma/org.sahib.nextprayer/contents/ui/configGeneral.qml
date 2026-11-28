import QtQuick
import QtQuick.Controls as QQC2
import QtQuick.Layouts
import org.kde.kirigami as Kirigami
import org.kde.kcmutils as KCM

KCM.SimpleKCM {
    property string cfg_layout
    property string cfg_compactShows
    property alias cfg_alternateSeconds: alternateSpin.value
    property string cfg_displayStyle
    property string cfg_timeFormat
    property string cfg_seconds
    property string cfg_labelStyle
    property alias cfg_fontScale: fontSpin.value
    property alias cfg_boldName: boldCheck.checked
    property alias cfg_elapsedMinutes: elapsedSpin.value

    component Choice: QQC2.ComboBox {
        property string cfgValue
        signal picked(string value)
        textRole: "text"
        valueRole: "value"
        Component.onCompleted: currentIndex = Math.max(0, indexOfValue(cfgValue))
        onCfgValueChanged: currentIndex = Math.max(0, indexOfValue(cfgValue))
        onActivated: picked(currentValue)
    }

    Kirigami.FormLayout {
        Choice {
            Kirigami.FormData.label: "Layout:"
            cfgValue: cfg_layout
            onPicked: v => cfg_layout = v
            model: [
                { text: "Regular: prayer and time, then time left (two columns)", value: "regular" },
                { text: "Compact: one column", value: "compact" },
                { text: "Single line", value: "line" }
            ]
        }
        Choice {
            id: compactChoice
            Kirigami.FormData.label: "Compact shows:"
            visible: cfg_layout === "compact"
            cfgValue: cfg_compactShows
            onPicked: v => cfg_compactShows = v
            model: [
                { text: "Time left (After 00:03)", value: "countdown" },
                { text: "Prayer time (Maghrib 19:37)", value: "time" },
                { text: "Alternate between both", value: "alternate" }
            ]
        }
        QQC2.SpinBox {
            id: alternateSpin
            Kirigami.FormData.label: "Switch every (seconds):"
            visible: cfg_layout === "compact" && cfg_compactShows === "alternate"
            from: 2
            to: 60
        }
        Choice {
            Kirigami.FormData.label: "Single line text:"
            visible: cfg_layout === "line"
            cfgValue: cfg_displayStyle
            onPicked: v => cfg_displayStyle = v
            model: [
                { text: "Prayer and time left (Asr 1:23:45)", value: "countdown" },
                { text: "Prayer and its time (Asr 15:30)", value: "time" },
                { text: "Prayer, time and time left (Asr 15:30 · 1:23:45)", value: "both" },
                { text: "Time left only (1:23:45)", value: "countdownOnly" }
            ]
        }

        Item { Kirigami.FormData.isSection: true }

        Choice {
            Kirigami.FormData.label: "Time left as:"
            cfgValue: cfg_timeFormat
            onPicked: v => cfg_timeFormat = v
            model: [
                { text: "Clock (01:23:45)", value: "digital" },
                { text: "Words (1 h 23 min)", value: "words" },
                { text: "Minutes (83 min)", value: "minutes" }
            ]
        }
        Choice {
            Kirigami.FormData.label: "Seconds:"
            cfgValue: cfg_seconds
            onPicked: v => cfg_seconds = v
            model: [
                { text: "Same as Sahib (Settings > Desktop)", value: "follow" },
                { text: "Always show", value: "always" },
                { text: "Only in the last 10 minutes", value: "last10" },
                { text: "Never (minutes round up, never 00:00 early)", value: "never" }
            ]
        }
        Choice {
            Kirigami.FormData.label: "Label above the time left:"
            cfgValue: cfg_labelStyle
            onPicked: v => cfg_labelStyle = v
            model: [
                { text: "After / Since", value: "after" },
                { text: "In / Since", value: "in" },
                { text: "None", value: "none" }
            ]
        }
        RowLayout {
            Kirigami.FormData.label: "Text size:"
            QQC2.SpinBox {
                id: fontSpin
                from: 70
                to: 160
                stepSize: 5
            }
            QQC2.Label { text: "%" }
        }
        QQC2.CheckBox {
            id: boldCheck
            Kirigami.FormData.label: "Prayer name:"
            text: "Bold"
        }

        Item { Kirigami.FormData.isSection: true }

        RowLayout {
            Kirigami.FormData.label: "After a prayer begins:"
            QQC2.Label { text: "show time since it began for" }
            QQC2.SpinBox {
                id: elapsedSpin
                from: 0
                to: 60
            }
            QQC2.Label { text: "min" }
        }
        QQC2.Label {
            text: "0 goes straight to the next prayer. Click the widget for the prayer panel, middle-click to open Sahib."
            opacity: 0.7
            wrapMode: Text.WordWrap
            Layout.maximumWidth: Kirigami.Units.gridUnit * 24
        }
    }
}
