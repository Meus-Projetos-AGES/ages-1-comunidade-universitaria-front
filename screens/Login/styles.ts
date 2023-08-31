import { Dimensions, StyleSheet } from "react-native";
import { theme } from "../../theme";
import { globalStyles } from "../../styles/global";
import { useState } from "react";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    imageWrapper: {
        maxHeight: "35%",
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
        width: windowWidth * 0.8,
        height: 50,
        borderRadius: 10,
        paddingLeft: windowWidth * 0.05,
        marginBottom: 5,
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
    passwordRemember: {
        flexDirection: 'row', 
        alignItems: 'center',
        paddingTop: windowWidth * 0.03,
        paddingLeft: windowWidth * 0.09,
        paddingBottom: windowWidth * 0.07,
        color: "#000000CC",
    },
    or: {
        color: "#00000099",
        alignSelf: 'center',
        fontFamily: 'sora-bold',
        fontSize: 14,
        paddingTop: windowWidth * 0.01,
        paddingBottom: windowWidth * 0.01,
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
        paddingLeft: windowWidth * 0.04,
        fontFamily: 'sora-regular',
    },
    microsoftLogo : {
        marginLeft: 20,
    },
    cadastrarWrapper: {
        flexDirection: 'row',
        alignSelf: 'center',
        marginTop: windowWidth * 0.2,
        color: '#606060',
        fontFamily: 'sora-bold',
        fontSize: 13,
    }
});