import { StyleSheet } from "react-native";
import { theme } from "../../theme";
import { globalStyles } from "../../styles/global";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    image: {
        width: 64,
        height: 64,
        marginLeft: 30,
        marginTop: 80,
        padding: 40,
    }, 
    title: {
        ...globalStyles.titleText,
        color: theme.colors.primary,
        fontSize: 24,
        marginRight: 0,
        marginLeft: 120,
    },
    input: {
        height: 16,
        backgroundColor: '#1f1e25',
        borderRadius: 5,
        color: '#fff',
        padding: 16,
        fontSize: 16,
        marginRight: 20,
        marginLeft: 20,
        marginBottom: 20,
    },
});