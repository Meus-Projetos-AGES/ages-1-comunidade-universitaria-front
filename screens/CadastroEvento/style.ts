import { StyleSheet } from 'react-native'
import { theme } from '../../theme'


const {
    colors: { gray400 },
} = theme

export const styles = StyleSheet.create({
    cadastroEventoContainer: {
        width: '100%',
        height: '100%',
        backgroundColor: 'white',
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
        width: '100%',
    },
})
