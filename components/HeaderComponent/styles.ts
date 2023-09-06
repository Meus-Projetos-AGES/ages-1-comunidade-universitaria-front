import { StyleSheet } from 'react-native'
import { theme } from '../../theme'

const {
    colors: { primary, lightBlue },
} = theme

export const headerComponentStyles = StyleSheet.create({
    headerContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        backgroundColor: 'white',
    },
    headerTitleContainer: {
        flex: 1,
        paddingRight: 32,
    },
    headerTitle: {
        color: primary,
        fontFamily: 'sora-semibold',
        fontSize: 24
    },
    headerBackButtonContainer: {
        width: 32,
        height: 32,
        backgroundColor: lightBlue,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
})
})
