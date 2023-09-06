import { View } from 'react-native'
import { Appbar, Text } from 'react-native-paper'
import { theme } from '../../theme'
import { headerComponentStyles } from './styles'

const { Header, BackAction } = Appbar

interface HeaderComponentProps {
    title: string
    canGoBack?: boolean
    goBackFunction?: () => void
}

export function HeaderComponent({
    title,
    canGoBack = false,
    goBackFunction,
}: HeaderComponentProps) {
    const {
        colors: { primary },
    } = theme
    const { headerContainer, headerTitle, headerBackButtonContainer } =
        headerComponentStyles

    return (
        <Header style={headerContainer}>
            {canGoBack ? (
                <View style={headerBackButtonContainer}>
                    <BackAction
                        iconColor={primary}
                        size={18}
                        onPress={goBackFunction}
                    />
                </View>
            ) : null}
            <View style={headerTitleContainer}>
                <Text
                    style={[
                        headerTitle,
                        { textAlign: canGoBack ? 'center' : 'left' },
                    ]}
                >
                    {title}
                </Text>
            </View>
        </Header>
    )
}
