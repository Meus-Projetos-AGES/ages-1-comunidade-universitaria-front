import { StyleSheet } from 'react-native'
import { theme } from '../../theme'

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
    interestFormTitle: {
        fontFamily: 'sora-regular',
        fontSize: 12,
        paddingBottom: 20,
    },
    interestField: {
        width: '100%',
        fontFamily: 'sora-regular',
        fontSize: 12, 
        flexDirection: "row",
        gap: 4
    }
})