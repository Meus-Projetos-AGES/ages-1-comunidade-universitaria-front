import { View } from 'react-native'
import { Text } from 'react-native-paper'
import { StyleSheet } from 'react-native'
import  SearchBarComponent  from '../../components/SearchBarComponent'
import { ButtonComponent } from '../../components/ButtonComponent'
import MyComponent from '../../components/ButtonsGroupComponent'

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
                paddingVertical: 19
            }}>
            <MyComponent/>
          </View>
        </View>
    )
}

const styles = StyleSheet.create({
    row:{
        flexDirection: 'row'
    },

    button:{
        width:15,
        height:15,
        borderRadius:50
    },

    searchBarSize:{
        paddingVertical: 15,
        paddingHorizontal: 18,
        width: 305
    }
})
