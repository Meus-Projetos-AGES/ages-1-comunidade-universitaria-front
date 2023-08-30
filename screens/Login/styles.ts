import { Dimensions, StyleSheet } from "react-native";
import { theme } from "../../theme";
import { globalStyles } from "../../styles/global";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        
    },
    imageWrapper: {
        maxHeight: 200,
    },
    image: {
        width: "55%",
        maxHeight: '100%',
        resizeMode: 'contain',
        alignSelf: 'center',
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
        shadowColor: "#00000099",
        shadowOffset: {
        width: 0,
        height:0,
        },
        shadowOpacity: 0.25,
        shadowRadius: 2,
        elevation: 15,
    },
    buttonText: {
        color: '#FFF',
        fontSize: 15,
        fontWeight: 'bold'
    },
    passwordRemember: {
        flexDirection: 'row', 
        alignItems: 'center',
        paddingLeft: 36,
        paddingBottom: 20,
        color: "#000000CC",
    },
    or: {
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
        paddingLeft: 10,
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
        marginTop: 100,
        flexDirection: 'row',
    },
});