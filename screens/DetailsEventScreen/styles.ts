import { Dimensions, StyleSheet } from "react-native";
import { theme } from "../../theme";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const commonIconStyle = {
    backgroundColor: theme.colors.lightBlue,
    color: theme.colors.primary,
};

const boldText = {
    fontFamily: 'sora-bold',
};

export const styles = StyleSheet.create({
    header: {
        backgroundColor: theme.colors.background,
    },
    image: {
        width: windowWidth,
        height: Math.max(windowHeight * 0.15, 200),
    },
    topLeftIcons: {
        left: '7%',
        position: 'absolute',
        top: '30%',
        ...commonIconStyle,
    },
    topRightIcons: {
        right: '7%',
        position: 'absolute',
        top: '30%',
        ...commonIconStyle,
    },
    screen: {
        backgroundColor: theme.colors.background,
        paddingHorizontal: 30,
    },
    container: {
        flexDirection: 'row',
        paddingTop: 20,
        justifyContent: "space-between",
    },
    eventName: {
        fontSize: 22,
        ...boldText,
    },
    eventPlace: {
        fontSize: 13,
        color: "#00000066",
        ...boldText,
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
        ...boldText,
    },
    eventCommunity: {
        ...boldText,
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
        
        ...boldText,
    },
    eventWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 30,
    },
    eventDate: {
        fontSize: 14,
        
        ...boldText,
        flex: 1,
    },
    eventHour: {
        fontSize: 14,
        
        ...boldText,
        flex: 1,
    },
    eventLocaleWrapper: {
        alignItems: 'center',
        flexDirection: 'row',    
        paddingTop: 12,    
    },
    eventLocale: {
        fontSize: 14,
        ...boldText,
    },
    icons: {
        backgroundColor: theme.colors.lightBlue,
        color: theme.colors.primary,
    },
    hashtags: {
        flexDirection: 'row',
        paddingTop: 16,
        fontSize: 12,
    },
    eventDescriptionWrapper: {
        paddingTop: 20,
    },
    eventDescriptionTitle: {
        
        ...boldText,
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
        ...commonIconStyle,
    },
});