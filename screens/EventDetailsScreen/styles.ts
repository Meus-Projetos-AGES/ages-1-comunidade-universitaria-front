import { Dimensions, StyleSheet } from 'react-native'
import { theme } from '../../theme'

const windowWidth = Dimensions.get('window').width
const windowHeight = Dimensions.get('window').height

const {
  colors: { primary, secondary },
} = theme
export const styles = StyleSheet.create({
  eventPriceWrapperFree: {
    height: windowHeight * 0.05,
    width: '20%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: primary,
    borderRadius: 25,
  },
  eventPriceWrapperPaid: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: primary,
    borderRadius: 25,
    width: 45,
    height: 45,
  },
  callToActionSubscribe: {
    borderColor: primary,
    backgroundColor: primary,
  },
  callToActionUnsubscribe: {
    borderColor: '#C40000',
    backgroundColor: secondary,
  },
  callToActionText: {
    color: '#C40000',
  },
})
