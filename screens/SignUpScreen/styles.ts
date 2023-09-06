import { StyleSheet } from "react-native";
import { theme } from "../../theme";

const { colors: { gray500 } } = theme

export const styles = StyleSheet.create({
    signUpContainer: {
        width: '100%',
        height: '100%',
        backgroundColor: 'white'
    },
    signUpFormContainer: {
        flex: 1,
        paddingHorizontal: 30,
        paddingTop: 50,
    },
    signUpFormTitle: {
        fontFamily: 'sora-bold',
        fontSize: 14,
        color: gray500,
        paddingBottom: 20
    },
    signUpForm: {
        flex: 1,
        gap: 6
    },
    signUpField: {
        width: '100%'
    }
});
