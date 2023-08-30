import { StyleSheet } from "react-native";
import { theme } from "../../theme";
import { globalStyles } from "../../styles/global";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        marginTop: 30,
    },
    image: {
        width: "55%",
        resizeMode: 'contain',
        alignSelf: 'center',
        marginTop: 10,
    },
    title: {
        ...globalStyles.titleText,
        color: theme.colors.primary,
        fontSize: 24,
        marginLeft: 120,
    },
    input: {
        fontSize: 14,
        fontFamily: 'sora-regular',
        backgroundColor: theme.colors.background,
        alignSelf: 'center',
        width: '80%',
        height: 50,
        borderRadius: 10,
        marginBottom: 10,
        fontWeight: 'bold',

        shadowColor: "#000",
        shadowOffset: {
        width: 0,
        height: 0
        },
        shadowOpacity: 0.15,
        shadowRadius: 2,
        elevation: 2
    },
    loginButton: {
        alignSelf: 'center',
        backgroundColor: theme.colors.primary,
        width: '80%',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        height: 50,
        marginBottom: 20,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 15,
        fontWeight: 'bold'
    },
    passwordRemember: {
        flexDirection: 'row', 
        alignItems: 'center',
        marginLeft: 35,
        marginBottom: 20,
        color: "#000000CC",
    },
    or: {
        marginBottom: 20,
        color: "#00000099",
        alignSelf: 'center',
        fontFamily: 'sora-regular',
        fontSize: 14,
    },
    microsoftInput: {
        alignSelf: 'center',
        backgroundColor: theme.colors.background,
        width: '80%',
        borderRadius: 10,
        justifyContent: 'flex-start',
        alignItems: 'center',
        height: 42,
        marginBottom: 20,
        flexDirection: 'row',
        shadowColor: "#000",

        shadowOffset: {
        width: 0,
        height: 0
        },
        shadowOpacity: 0.15,
        shadowRadius: 2,
        elevation: 2
    },
    microsoftButtonText: {
        color: "#000000CC",
        fontSize: 12,
        marginLeft: 10,
        fontFamily: 'sora-regular',
    },
    microsoftLogo : {
        width: 18,
        height: 18,
        marginLeft: 20,
    },
    cadastrar: {
        color: '#606060',
        alignSelf: 'center',
        fontFamily: 'sora-bold',
        fontSize: 13,
        marginTop: 130,
        flexDirection: 'row',
    },
});