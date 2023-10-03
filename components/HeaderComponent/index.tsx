import { Ionicons } from '@expo/vector-icons'
import { StyleProp, View, ViewStyle } from 'react-native'
import { Appbar, Text } from 'react-native-paper'
import { customColors, theme } from '../../theme'

const { Header, BackAction } = Appbar

interface HeaderComponentProps {
    title: string
    canGoBack?: boolean
    goBackFunction?: () => void
    customHeaderStyles?: StyleProp<ViewStyle>
    rightButton?: 'add' | 'none'
    navigateRightButton?: () => void
}

export function HeaderComponent({
    title,
    canGoBack = false,
    goBackFunction,
    customHeaderStyles,
    rightButton = 'none',
    navigateRightButton,
}: HeaderComponentProps) {
    const {
        colors: { primary },
    } = theme

    return (
        <Header
            style={[
                {
                    paddingHorizontal: 20,
                    paddingTop: 20,
                    backgroundColor: 'white',
                },
                customHeaderStyles,
            ]}
        >
            {canGoBack ? (
                <View
                    style={{
                        width: 32,
                        height: 32,
                        backgroundColor: customColors.lightBlue,
                        borderRadius: 25,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <BackAction
                        iconColor={primary}
                        size={18}
                        onPress={goBackFunction}
                    />
                </View>
            ) : null}
            <View
                style={{
                    flex: 1,
                    paddingRight: 32,
                }}
            >
                <Text
                    style={{
                        textAlign: canGoBack ? 'center' : 'left',
                        color: primary,
                        fontFamily: 'sora-semibold',
                        fontSize: 24,
                    }}
                >
                    {title}
                </Text>
            </View>
            {rightButton === 'add' ? (
                <View
                    style={{
                        width: 32,
                        height: 32,
                        backgroundColor: customColors.lightBlue,
                        borderRadius: 25,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                    onTouchEnd={navigateRightButton}
                >
                    <Ionicons name="add-outline" size={24} color={primary} />
                </View>
            ) : null}
        </Header>
    )
}
