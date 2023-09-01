import { Dimensions, StyleSheet } from "react-native";
import { theme } from "../../theme";

const windowWidth = Dimensions.get('screen').width;
const windowHeight = Dimensions.get('screen').height;

export const styles = StyleSheet.create({
    teste: {
        textAlign: 'center',
        alignItems: 'center',
        fontSize: 24,
        color: 'blue',
        fontFamily: 'sora-bold',
        paddingTop: windowWidth * 0.1,
    }
});