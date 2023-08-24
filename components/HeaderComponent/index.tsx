import { Appbar, Text } from "react-native-paper";
import { headerComponentStyles } from "./styles";
import { View } from "react-native";
import { theme } from "../../theme";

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
    const {colors: { primary }} = theme
    const {
        headerContainer,
        headerTitle,
        headerBackButtonContainer,
        headerBackButton
    } = headerComponentStyles

    return (
        <Header style={headerContainer}>
            {canGoBack ?
                <View style={headerBackButtonContainer}>
                    <BackAction
                        onPress={goBackFunction}
                        style={headerBackButton}
                        iconColor={primary}
                    />
                </View>
                :
                null
            }
            <Text style={[ headerTitle,
                { textAlign: canGoBack ? 'center' : 'left' }
            ]}>
                {title}
            </Text>
            {canGoBack ?
                <View style={{ flex: 1 }} />
                :
                null
            }
        </Header>
    )
}
