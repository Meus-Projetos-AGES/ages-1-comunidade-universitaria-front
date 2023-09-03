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
        top: '30%',
        left: '7%',
        backgroundColor: theme.colors.lightBlue,
    },
    shareIcon: {
        position: 'absolute',
        backgroundColor: theme.colors.lightBlue,
        top: '30%',
        right: '7%',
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
        width: windowWidth * 0.15,
        height: windowHeight * 0.05,
        borderRadius: 20,
    },
    eventPrice: {
        color: '#fff',
        fontSize: 16,
        fontFamily: 'sora-bold',
    },
    eventCommunity: {
        fontFamily: 'sora-bold',
        fontSize: 14,
        paddingTop: 20,
    },
    eventOwnerWrapper: {
        flexDirection: 'row',
        paddingTop: 5,
        alignItems: 'center',
    },
    eventOwner: {
        fontSize: 13,
        color: "#000000B2",
        fontFamily: 'sora-bold',
    },
    eventWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 30,
    },
    eventDate: {
        fontSize: 14,
        fontFamily: 'sora-bold',
        flex: 1,
    },
    eventHour: {
        fontSize: 14,
        fontFamily: 'sora-bold',
        flex: 1,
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
    buttonsStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        height: windowHeight * 0.35,
        width: windowWidth * 0.55,
    },
    bottomIcon: {
        backgroundColor: theme.colors.lightBlue,
        color: theme.colors.primary,
        // flex: 1,  
    },
});