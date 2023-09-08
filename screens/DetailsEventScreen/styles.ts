import { Dimensions, StyleSheet } from "react-native";
import { theme } from "../../theme";

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const commonIconStyle = {
    backgroundColor: theme.colors.secondary,
    color: theme.colors.primary,
};

const boldText = {
    fontFamily: 'sora-bold',
};

const commonEventPriceStyle = {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0054F7',
    borderRadius: 25,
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
        paddingRight: 30,
        paddingLeft: 30,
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
    eventPriceWrapperFree: {
        width: windowWidth * 0.165,
        height: windowHeight * 0.05,
        ...commonEventPriceStyle,
    },
    eventPriceWrapper: {
        width: windowWidth * 0.11,
        height: windowHeight * 0.05,
        ...commonEventPriceStyle,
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
        maxHeight: 200,
        paddingTop: 20,
        minHeight: 200,
    },
    eventDescriptionTitle: {
        ...boldText,
        fontSize: 14,
    },
    eventDescription: {
        paddingTop: 10,
        fontSize: 14,
    },
    bottomButtons: {
        alignItems: 'center',
        flexDirection: 'row',
        width: windowWidth * 0.7,
        gap: 15,
        alignSelf: 'flex-end',
        height: windowHeight * 0.25,
    },
    bottomIcon: {
        backgroundColor: theme.colors.lightBlue,
        color: theme.colors.primary,
    },
    circleStyle: {
        width: windowWidth * 0.15,
        height: windowHeight * 0.068,
        borderRadius: 50,
        backgroundColor: theme.colors.lightBlue,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
