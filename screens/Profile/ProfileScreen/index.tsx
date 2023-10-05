import { Text, View } from 'react-native'
import { Avatar, useTheme } from 'react-native-paper'
import { AccountIcon } from '../../../assets/AccountIcon'
import { ButtonComponent } from '../../../components/ButtonComponent'
import { useAuth } from '../../../hooks/useAuth'
import { theme } from '../../../theme'
import { TabProfileComponent } from './components/TabProfileComponent'

export function ProfileScreen() {
    const { colors } = useTheme<typeof theme>()
    const { loading, signOut } = useAuth()

    async function handleSignOut() {
        await signOut()
    }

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
                            color: colors.gray600,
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
            <View style={{ paddingVertical: 20, gap: 30 }}>
                <Text
                    style={{
                        fontFamily: 'sora-semibold',
                        fontSize: 13,
                        color: colors.gray500,
                    }}
                >
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking at
                    its layout.
                </Text>
            </View>
            <View
                style={{
                    paddingHorizontal: 10,
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                }}
            >
                <View>
                    <Text
                        style={{
                            textAlign: 'center',
                            fontFamily: 'sora-bold',
                            fontSize: 16,
                            lineHeight: 20,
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
                        }}
                    >
                        Publicações
                    </Text>
                </View>
                <View>
                    <Text
                        style={{ textAlign: 'center', fontFamily: 'sora-bold' }}
                    >
                        234
                    </Text>
                    <Text
                        style={{ textAlign: 'center', fontFamily: 'sora-bold' }}
                    >
                        Seguidores
                    </Text>
                </View>
                <View>
                    <Text
                        style={{ textAlign: 'center', fontFamily: 'sora-bold' }}
                    >
                        203
                    </Text>
                    <Text
                        style={{ textAlign: 'center', fontFamily: 'sora-bold' }}
                    >
                        Seguindo
                    </Text>
                </View>
            </View>
            <TabProfileComponent
                icon={() => (
                    <AccountIcon
                        width={24}
                        height={24}
                        color={colors.primary}
                    />
                )}
                label="Informações da conta"
            />
            <View style={{ paddingBottom: 80 }}>
                <ButtonComponent
                    isLoading={loading}
                    content="Configurações"
                    onPress={handleSignOut}
                    customButtonStyles={{
                        borderRadius: 0,
                        backgroundColor: 'white',
                        borderWidth: 0,
                        alignItems: 'flex-start',
                    }}
                    customTextStyles={{
                        fontFamily: 'sora-bold',
                        color: 'black',
                        fontSize: 12,
                        textAlign: 'left',
                    }}
                />
            </View>
            <ButtonComponent
                isLoading={loading}
                content="Sair"
                onPress={handleSignOut}
                customButtonStyles={{
                    borderRadius: 0,
                    backgroundColor: 'white',
                    borderWidth: 0,
                    alignItems: 'flex-start',
                }}
                customTextStyles={{
                    fontFamily: 'sora-bold',
                    color: 'black',
                    fontSize: 12,
                    textAlign: 'left',
                }}
            />
        </View>
    )
}
