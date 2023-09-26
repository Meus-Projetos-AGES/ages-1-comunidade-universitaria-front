import { View } from 'react-native'
import { IconButton, Text } from 'react-native-paper'
import { StyleSheet } from 'react-native'
import  SearchBarComponent  from '../../components/SearchBarComponent'
import { theme } from '../../theme'

export function GroupScreen() {
    return (
        <View
            style={styles.row}>
          <View
            style={styles.searchBarSize}>
            <SearchBarComponent/>
          </View>
          <View
            style={{
                paddingVertical: 12,
                paddingLeft: 0
            }}>
            <IconButton
                size={22}
                icon="filter"
                style={{ backgroundColor: theme.colors.lightBlue }}
                iconColor={theme.colors.primary}/>
          </View>
          <View
            style={{
                paddingVertical: 12,
                paddingLeft: 4
            }}>
            <IconButton
                size={22}
                icon="plus"
                style={{ backgroundColor: theme.colors.lightBlue }}
                iconColor={theme.colors.primary}/>
          </View>
        </View>
    )
}

const styles = StyleSheet.create({
    row:{
        flexDirection: 'row',
        alignItems: 'center'
    },

    searchBarSize:{
        paddingVertical: 15,
        paddingHorizontal: 18,
        paddingRight: 0,
        width: 295,
    },
})
