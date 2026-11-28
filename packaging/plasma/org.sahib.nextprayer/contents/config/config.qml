import QtQuick
import org.kde.plasma.configuration

ConfigModel {
    ConfigCategory {
        name: i18n("Display")
        icon: "preferences-desktop-display"
        source: "configGeneral.qml"
    }
    ConfigCategory {
        name: i18n("Near prayer time")
        icon: "appointment-soon"
        source: "configAlerts.qml"
    }
}
