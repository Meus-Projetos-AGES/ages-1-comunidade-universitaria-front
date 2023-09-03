import { StyleSheet } from 'react-native'
import { theme } from '../../theme'

const {
    colors: { primary, gray400 },
} = theme

export const buttonComponentStyles = StyleSheet.create({
    buttonContainer: {
        width: '100%',
        borderRadius: 50,
        borderWidth: 1,
    },
    buttonOutlineContainer: {
        borderColor: gray400,
    },
    textButton: {
        fontSize: 16,
        fontSize: 16,
        fontFamily: 'sora-bold',
        paddingVertical: 6,
        color: 'white',
    },
    textButtonOutline: {
        color: primary,
    },
})
