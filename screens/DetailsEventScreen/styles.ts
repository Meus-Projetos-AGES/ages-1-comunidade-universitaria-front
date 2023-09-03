import { Dimensions, StyleSheet } from "react-native";
import { theme } from "../../theme";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const styles = StyleSheet.create({
    header: {
        backgroundColor: theme.colors.background,
        paddingBottom: 80,
    },
    image: {
        width: windowWidth,
        height: windowHeight * 0.15,
        minHeight: 200,
    },
    goBackIcon: {
        position: 'absolute',
        top: 30,
        left: 20,
        backgroundColor: theme.colors.lightBlue,
        flexDirection: 'row',
    },
    shareIcon: {
        position: 'absolute',
        backgroundColor: theme.colors.lightBlue,
        top: 30,
        right: 30,
    },
    screen: {
        backgroundColor: theme.colors.background,
        paddingLeft: 30,
        paddingRight: 30,
    },
    container: {
        flexDirection: 'row',
        paddingTop: 20,
        justifyContent: "space-between",
    },
    eventName: {
        fontSize: 22,
        fontFamily: 'sora-bold',
    },
    eventPlace: {
        fontSize: 13,
        color: "#00000066",
        fontFamily: 'sora-bold',
    },
    eventPriceWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0054F7',
        width: windowWidth * 0.3,
        height: windowHeight * 0.05,
        borderRadius: 50,
    },
    eventPrice: {
        color: '#fff',
        fontSize: 14,
        fontFamily: 'sora-bold',
    },
    eventCommunity: {
        fontFamily: 'sora-bold',
        fontSize: 14,
        paddingTop: 20,
    },
    eventOwner: {
        fontSize: 12,
        color: "#00000066",
        fontFamily: 'sora-bold',
    },
    eventDateWrapper: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 30,
    },
    eventDate: {
        fontSize: 14,
        fontFamily: 'sora-bold',
    },
    eventHour: {
        fontSize: 14,
        fontFamily: 'sora-bold',
    },
    eventLocaleWrapper: {
        alignItems: 'center',
        flexDirection: 'row',    
        paddingTop: 12,    
    },
    eventLocale: {
        fontSize: 14,
        fontFamily: 'sora-bold',
    },
    icons: {
        backgroundColor: theme.colors.lightBlue,
        color: theme.colors.primary,
    },
    hashtags: {
        flexDirection: 'row',
        paddingTop: 16,
        fontWeight: 'normal',
        fontSize: 12,
    },
    eventDescriptionWrapper: {
        paddingTop: 20,
    },
    eventDescriptionTitle: {
        fontFamily: 'sora-bold',
        fontSize: 14,
    },
    eventDescription: {
        paddingTop: 10,
        fontSize: 14,
    },
    bottomIcon: {
        backgroundColor: theme.colors.lightBlue,
        color: theme.colors.primary,
    },
    buttonsStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        height: windowHeight * 0.45,
        width: windowWidth * 0.7,
        paddingRight: 30,
        
    }
});