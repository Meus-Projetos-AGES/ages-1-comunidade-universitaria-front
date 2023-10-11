import { View, Switch } from 'react-native'
import { Text } from 'react-native-paper'
import { useState } from 'react'
import { theme } from '../../../theme'

export function SettingsScreen() {
    const ConfigSwitch = () => {
        const [isSwitchOn, setIsSwitchOn] = useState(false)

        return (
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: 30,
                    paddingBottom: 20,
                    paddingHorizontal: 30,
                }}
            >
                <Text
                    style={{
                        fontFamily: 'sora-semibold',
                        fontSize: 14,
                        textAlign: 'center',
                    }}
                >
                    Permitir notificações
                </Text>
                <Switch
                    value={isSwitchOn}
                    onValueChange={(v) => setIsSwitchOn(v)}
                    thumbColor={theme.colors.primary}
                    trackColor={{ true: theme.colors.lightBlue }}
                />
            </View>
        )
    }

    return (
        <View>
            <ConfigSwitch />
        </View>
    )
}
