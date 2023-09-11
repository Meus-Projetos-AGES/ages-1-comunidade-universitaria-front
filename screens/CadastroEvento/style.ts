import { StyleSheet } from 'react-native'
import { theme } from '../../theme'

const {
    colors: { gray400 },
} = theme

export const styles = StyleSheet.create({
    cadastroEventoContainer: {
        flex: 1,
        backgroundColor: 'white',
        padding: 30,
    },
    cadastroEventoFormContainer: {
        flex: 1,
        paddingHorizontal: 30,
        paddingTop: 50,
    },
    cadastroEventoFormTitle: {
        fontFamily: 'sora-bold',
        fontSize: 14,
        color: gray400,
        paddingBottom: 20,
    },
    cadastroEventoForm: {
        flex: 1,
        gap: 6,
    },
    cadastroEventoField: {
        flex: 1,
    },
})
