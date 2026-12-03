import QtQuick
import QtQuick.Controls as QQC2
import QtQuick.Layouts
import org.kde.kirigami as Kirigami
import org.kde.kcmutils as KCM
import org.kde.kquickcontrols as KQuickControls

KCM.SimpleKCM {
    property alias cfg_leadMinutes: leadSpin.value
    property alias cfg_blinkMinutes: blinkSpin.value
    property string cfg_blinkStrength
    property string cfg_blinkPattern
    property string cfg_highlightStyle
    property string cfg_highlightEdge
    property alias cfg_highlightThickness: thickSpin.value
    property alias cfg_customColors: customCheck.checked
    property alias cfg_approachColor: approachButton.color
    property alias cfg_enteredColor: enteredButton.color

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
        RowLayout {
            Kirigami.FormData.label: "Highlight from:"
            QQC2.SpinBox {
                id: leadSpin
                from: 0
                to: 120
            }
            QQC2.Label { text: leadSpin.value === 0 ? "min before (0 = Sahib's reminder time)" : "min before" }
        }
        Choice {
            Kirigami.FormData.label: "Highlight:"
            cfgValue: cfg_highlightStyle
            onPicked: v => cfg_highlightStyle = v
            model: [
                { text: "Thin bar on the edge", value: "edge" },
                { text: "Outline around the whole widget", value: "outline" },
                { text: "Small dot", value: "dot" },
                { text: "None", value: "none" }
            ]
        }
        Choice {
            Kirigami.FormData.label: "Bar position:"
            visible: cfg_highlightStyle === "edge"
            cfgValue: cfg_highlightEdge
            onPicked: v => cfg_highlightEdge = v
            model: [
                { text: "Automatic (edge facing the screen)", value: "auto" },
                { text: "Bottom", value: "bottom" },
                { text: "Top", value: "top" },
                { text: "Left", value: "left" }
            ]
        }
        RowLayout {
            Kirigami.FormData.label: "Line thickness:"
            visible: cfg_highlightStyle === "edge" || cfg_highlightStyle === "outline"
            QQC2.SpinBox {
                id: thickSpin
                from: 1
                to: 8
            }
            QQC2.Label { text: "px" }
        }

        Item { Kirigami.FormData.isSection: true }

        RowLayout {
            Kirigami.FormData.label: "Blink in the last:"
            QQC2.SpinBox {
                id: blinkSpin
                from: 0
                to: 15
            }
            QQC2.Label { text: blinkSpin.value === 0 ? "min (off)" : "min" }
        }
        Choice {
            Kirigami.FormData.label: "Blink pattern:"
            enabled: blinkSpin.value > 0
            cfgValue: cfg_blinkPattern
            onPicked: v => cfg_blinkPattern = v
            model: [
                { text: "Fade", value: "fade" },
                { text: "Heartbeat", value: "heartbeat" }
            ]
        }
        Choice {
            Kirigami.FormData.label: "Blink strength:"
            enabled: blinkSpin.value > 0
            cfgValue: cfg_blinkStrength
            onPicked: v => cfg_blinkStrength = v
            model: [
                { text: "Subtle", value: "subtle" },
                { text: "Normal", value: "normal" }
            ]
        }

        Item { Kirigami.FormData.isSection: true }

        QQC2.CheckBox {
            id: customCheck
            Kirigami.FormData.label: "Colors:"
            text: "Use my own colors (otherwise the Plasma theme's)"
        }
        KQuickControls.ColorButton {
            id: approachButton
            Kirigami.FormData.label: "Prayer is near:"
            enabled: customCheck.checked
        }
        KQuickControls.ColorButton {
            id: enteredButton
            Kirigami.FormData.label: "Prayer has begun:"
            enabled: customCheck.checked
        }
    }
}
