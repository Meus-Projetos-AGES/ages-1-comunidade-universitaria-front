import { StyleSheet, View } from 'react-native'

export function GroupScreen() {
    return <View style={styles.row}></View>
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    searchBarSize: {
        paddingVertical: 15,
        paddingHorizontal: 18,
        paddingRight: 0,
        width: 295,
    },
})
