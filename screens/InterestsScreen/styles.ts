import { StyleSheet } from 'react-native'
import { theme } from '../../theme'

const {
    colors: { primary, gray600, },
} = theme

export const styles = StyleSheet.create({
    interestContainer: {
        width: '100%',
        height: '100%',
        backgroundColor: 'white',
    },
    interestFormContainer: {
        flex: 1,
        paddingHorizontal: 30,
        paddingTop: 50,
    },
    interestTitle: {
        fontFamily: 'sora-bold',
        fontSize: 30,
        paddingTop: 48,
        paddingBottom: 20,
        color: primary
    },
    interestSubtitle: {
        fontFamily: 'sora-regular',
        fontSize: 20,
        paddingBottom: 40,
        color: gray600
    },
    interestField: {
        width: '100%',
        fontFamily: 'sora-regular',
        fontSize: 12, 
        flexDirection: "row",
        gap: 4
    }
})