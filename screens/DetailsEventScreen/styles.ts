import { Dimensions, StyleSheet } from "react-native";
import { theme } from "../../theme";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

export const styles = StyleSheet.create({
    image: {
        width: windowWidth,
        height: windowHeight * 0.15,
        minHeight: 200,
    },
    screen: {
        paddingLeft: 30,
        paddingRight: 30,
        backgroundColor: "theme.colors.background",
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
        width: 48,
        height: 48,
        borderRadius: 50,
    },
    eventPrice: {
        color: '#fff',
        fontSize: 18,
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
        justifyContent: "space-between",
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
        paddingLeft: 8,
        fontSize: 14,
        fontFamily: 'sora-bold',
    },
    icons: {
        backgroundColor: theme.colors.lightBlue,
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
        height: windowHeight * 0.4,
        width: windowWidth * 0.7,
        marginTop: 20,
        maxHeight: 60,
    }
});