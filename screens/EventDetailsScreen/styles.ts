import { Dimensions, StyleSheet } from 'react-native'
import { customColors } from '../../theme'

const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height

export const styles = StyleSheet.create({
    eventPriceWrapperFree: {
        width: windowWidth * 0.165,
        height: windowHeight * 0.05,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0054F7',
        borderRadius: 25,
    },
    eventPriceWrapperPaid: {
        width: windowWidth * 0.11,
        height: windowHeight * 0.05,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0054F7',
        borderRadius: 25,
    },
    informationButtonsWrapper: {
        alignItems: 'center',
        flexDirection: 'row',
        width: windowWidth * 0.7,
        gap: 15,
        alignSelf: 'flex-end',
        height: windowHeight * 0.25,
    },
    circleStyle: {
        width: '20%',
        height: '25%',
        borderRadius: 50,
        backgroundColor: customColors.lightBlue,
        justifyContent: 'center',
        alignItems: 'center',
    },
})
