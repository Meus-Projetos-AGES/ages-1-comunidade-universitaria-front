import { useNavigation } from '@react-navigation/native'
import { useContext } from 'react'
import { Text, View } from 'react-native'
import { Avatar, useTheme } from 'react-native-paper'
import { AccountIcon } from '../../../assets/AccountIcon'
import { LogoutIcon } from '../../../assets/LogoutIcon'
import { SettingsIcon } from '../../../assets/SettingsIcon'
import { AuthContext } from '../../../contexts/AuthContext'
import { ProfileNavigatorRoutesProps } from '../../../routes/AppRoutes/ProfileRoutes'
import { theme } from '../../../theme'
import { TabProfileComponent } from './components/TabProfileComponent'

export function ProfileScreen() {
    const { colors } = useTheme<typeof theme>()
    const navigation = useNavigation<ProfileNavigatorRoutesProps>()
    const { signOut } = useContext(AuthContext)

    return (
        <View
            style={{
                flex: 1,
                paddingHorizontal: 20,
                paddingTop: 30,
            }}
        >
            <View style={{ flexDirection: 'row', gap: 10 }}>
                <Avatar.Image
                    size={64}
                    source={require('../../../assets/logo.png')}
                />
                <View
                    style={{ justifyContent: 'center', alignItems: 'center' }}
                >
                    <Text
                        style={{
                            fontFamily: 'sora-semibold',
                            fontSize: 16,
                            color: colors.gray800,
                            lineHeight: 22,
                        }}
                    >
                        João Dias
                    </Text>
                    <Text
                        style={{
                            fontFamily: 'sora-semibold',
                            fontSize: 14,
                            color: colors.gray400,
                            lineHeight: 22,
                        }}
                    >
                        @joao.dias
                    </Text>
                </View>
            </View>
            <View style={{ paddingVertical: 30 }}>
                <Text
                    style={{
                        fontFamily: 'sora-semibold',
                        fontSize: 13,
                        color: colors.gray700,
                    }}
                >
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking at
                    its layout.
                </Text>
            </View>
            <View style={{ flexDirection: 'row', paddingVertical: 10 }}>
                <View style={{ flex: 1 }}>
                    <Text
                        style={{
                            textAlign: 'center',
                            fontFamily: 'sora-bold',
                            fontSize: 16,
                            lineHeight: 20,
                            color: colors.gray700,
                        }}
                    >
                        14
                    </Text>
                    <Text
                        style={{
                            textAlign: 'center',
                            fontFamily: 'sora-semibold',
                            fontSize: 14,
                            lineHeight: 20,
                            color: colors.gray700,
                        }}
                    >
                        Publicações
                    </Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text
                        style={{
                            textAlign: 'center',
                            fontFamily: 'sora-bold',
                            fontSize: 16,
                            lineHeight: 20,
                            color: colors.gray700,
                        }}
                    >
                        234
                    </Text>
                    <Text
                        style={{
                            textAlign: 'center',
                            fontFamily: 'sora-semibold',
                            fontSize: 14,
                            lineHeight: 20,
                            color: colors.gray700,
                        }}
                    >
                        Seguidores
                    </Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text
                        style={{
                            textAlign: 'center',
                            fontFamily: 'sora-bold',
                            fontSize: 16,
                            lineHeight: 20,
                            color: colors.gray700,
                        }}
                    >
                        203
                    </Text>
                    <Text
                        style={{
                            textAlign: 'center',
                            fontFamily: 'sora-semibold',
                            fontSize: 14,
                            lineHeight: 20,
                            color: colors.gray700,
                        }}
                    >
                        Seguindo
                    </Text>
                </View>
            </View>
            <View style={{ flex: 1, paddingTop: 30 }}>
                <TabProfileComponent
                    icon={() => (
                        <AccountIcon
                            width={24}
                            height={24}
                            color={colors.primary}
                        />
                    )}
                    label="Informações da conta"
                    onPress={() => navigation.navigate('accountInfo')}
                />
                <TabProfileComponent
                    icon={() => (
                        <SettingsIcon
                            width={32}
                            height={32}
                            color={colors.primary}
                        />
                    )}
                    label="Configurações"
                    onPress={() => navigation.navigate('settings')}
                />
                <View style={{ flex: 1, justifyContent: 'flex-end' }}>
                    <TabProfileComponent
                        icon={() => (
                            <LogoutIcon
                                width={32}
                                height={32}
                                color={colors.primary}
                            />
                        )}
                        label="Logout"
                        // eslint-disable-next-line @typescript-eslint/no-misused-promises
                        onPress={signOut}
                        hasRightContent={false}
                    />
                </View>
            </View>
        </View>
    )
}
