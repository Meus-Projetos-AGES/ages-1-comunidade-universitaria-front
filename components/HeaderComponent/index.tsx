import { Platform, StyleProp, View, ViewStyle } from 'react-native'
import { Appbar, IconButton, Text, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

const { Header } = Appbar

interface HeaderComponentProps {
    title: string
    canGoBack?: boolean
    goBackFunction?: () => void
    customHeaderStyles?: StyleProp<ViewStyle>
}

export function HeaderComponent({
    title,
    canGoBack = false,
    goBackFunction,
    customHeaderStyles,
}: HeaderComponentProps) {
    const { colors } = useTheme<typeof theme>()

    return (
        <Header
            style={[
                {
                    paddingHorizontal: 20,
                    paddingTop: Platform.OS === 'ios' ? 0 : 20,
                    backgroundColor: 'white',
                    flexDirection: 'column',
                    gap: 30,
                },
                customHeaderStyles,
            ]}
            mode="small"
        >
            <View
                style={{
                    alignItems: 'center',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    paddingVertical: 10,
                }}
            >
                {canGoBack ? (
                    <IconButton
                        mode="contained-tonal"
                        icon="arrow-left"
                        size={18}
                        iconColor={colors.primary}
                        containerColor={colors.lightBlue}
                        onPress={goBackFunction}
                    />
                ) : null}
                <Text
                    style={{
                        flex: 1,
                        textAlign: canGoBack ? 'center' : 'left',
                        color: colors.primary,
                        fontFamily: 'sora-semibold',
                        fontSize: 24,
                    }}
                >
                    {title}
                </Text>
            </View>
        </Header>
    )
}
