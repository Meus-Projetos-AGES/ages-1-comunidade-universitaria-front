import { Dimensions, StyleSheet } from 'react-native'
import { theme } from '../../theme'

const windowWidth = Dimensions.get('screen').width
const windowHeight = Dimensions.get('screen').height

export const styles = StyleSheet.create({
    registerWrapper: {
        backgroundColor: theme.colors.background,
        flexDirection: 'row',
        alignSelf: 'center',
        marginTop: windowWidth * 0.3,
        color: '#606060',
        fontFamily: 'sora-bold',
        fontSize: 13,
    },
})
