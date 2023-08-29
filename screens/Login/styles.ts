import { StyleSheet } from "react-native";
import { theme } from "../../theme";
import { globalStyles } from "../../styles/global";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        
    },
    image: {
        width: "50%",
        resizeMode: 'contain',
        alignSelf: 'center',
    },
    title: {
        ...globalStyles.titleText,
        color: theme.colors.primary,
        fontSize: 24,
        marginLeft: 120,
    },
    input: {
        backgroundColor: theme.colors.background,
        alignSelf: 'center',
        width: '80%',
        height: 40,
        borderWidth: 0.5,
        borderRadius: 8,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    button: {
        alignSelf: 'center',
        backgroundColor: theme.colors.primary,
        width: '80%',
        borderRadius: 20,
        paddingVertical: 8,
        marginTop: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold'
    }

});