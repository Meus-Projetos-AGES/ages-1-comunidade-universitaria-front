import { FlatList, View } from 'react-native'
import { events } from '../../assets/mocks/events'
import { EventCardComponent } from '../../components/EventCardComponent'

export function EventsListScreen() {
    return (
        <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 30 }}>
            <FlatList
                data={events}
                renderItem={({ item }) => (
                    <EventCardComponent key={item.id} {...item} />
                )}
                ItemSeparatorComponent={() => (
                    <View style={{ marginVertical: 6 }}></View>
                )}
            />
        </View>
    )
}
