import { StyleSheet } from "react-native";
import { theme } from "../../theme";
import { globalStyles } from "../../styles/global";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    image: {
        width: 64,
        height: 64,
        marginTop: 50,
        marginLeft: 30,
        padding: 40,
    },
    title: {
        ...globalStyles.titleText,
        color: theme.colors.primary,
        fontSize: 24,
        marginRight: 50,
    }
});