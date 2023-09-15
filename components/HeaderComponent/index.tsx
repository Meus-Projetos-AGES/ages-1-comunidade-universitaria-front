import { StyleProp, View, ViewStyle } from 'react-native'
import { Appbar, IconButton, Text, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

const { Header } = Appbar

interface ActionsButtonsProps {
    name: 'plus' | 'filter'
    navigationFunction: () => void
}

interface HeaderComponentProps {
    title: string
    canGoBack?: boolean
    goBackFunction?: () => void
    customHeaderStyles?: StyleProp<ViewStyle>
    actionsButtons?: ActionsButtonsProps[]
}

export function HeaderComponent({
    title,
    canGoBack = false,
    goBackFunction,
    customHeaderStyles,
    actionsButtons = [],
}: HeaderComponentProps) {
    const { colors } = useTheme<typeof theme>()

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
                <IconButton
                    mode="contained-tonal"
                    icon="arrow-left"
                    size={18}
                    iconColor={colors.primary}
                    containerColor={colors.lightBlue}
                    onPress={goBackFunction}
                />
            ) : null}
            <View style={{ flex: 1, paddingRight: 32 }}>
                <Text
                    style={{
                        textAlign: canGoBack ? 'center' : 'left',
                        color: colors.primary,
                        fontFamily: 'sora-semibold',
                        fontSize: 24,
                    }}
                >
                    {title}
                </Text>
            </View>
            {actionsButtons.length > 0
                ? actionsButtons.map(({ name, navigationFunction }) => (
                      <IconButton
                          key={name}
                          mode="contained-tonal"
                          icon={name}
                          size={18}
                          iconColor={colors.primary}
                          containerColor={colors.lightBlue}
                          onPress={navigationFunction}
                      />
                  ))
                : null}
        </Header>
    )
}
