import QtQuick
import QtQuick.Controls as QQC2
import org.kde.kirigami as Kirigami
import org.kde.kcmutils as KCM

KCM.SimpleKCM {
    property alias cfg_displayStyle: styleCombo.currentValue

    Kirigami.FormLayout {
        QQC2.ComboBox {
            id: styleCombo
            Kirigami.FormData.label: "Panel text:"
            textRole: "text"
            valueRole: "value"
            model: [
                { text: "Prayer name and countdown (Asr 1:23:45)", value: "countdown" },
                { text: "Prayer name and time (Asr 15:30)", value: "time" },
                { text: "Name, time and countdown (Asr 15:30 \u00b7 1:23:45)", value: "both" },
                { text: "Countdown only (1:23:45)", value: "countdownOnly" }
            ]
            Component.onCompleted: currentIndex = Math.max(0, indexOfValue(Plasmoid.configuration.displayStyle))
        }
        QQC2.Label {
            text: "Seconds can be hidden in Sahib: Settings > Desktop > Show seconds."
            opacity: 0.7
            wrapMode: Text.WordWrap
        }
    }
}
