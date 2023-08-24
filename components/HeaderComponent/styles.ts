import { StyleSheet } from "react-native";
import { theme } from "../../theme";

const { colors: { primary, lightBlue } } = theme

export const headerComponentStyles = StyleSheet.create({
    headerContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        height: 'auto',
    },
    headerTitle: {
        color: primary,
        fontFamily: 'sora-semibold',
        fontSize: 24,
        flex: 1,
    },
    headerBackButtonContainer: {
        flex: 1,
    },
    headerBackButton: {
        backgroundColor: lightBlue,
        width: 32,
        height: 32,
    }
})
