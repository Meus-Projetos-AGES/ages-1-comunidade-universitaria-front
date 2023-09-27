import { useNavigation } from '@react-navigation/native'
import { useEffect } from 'react'
import { FlatList, View } from 'react-native'
import { useQuery } from 'react-query'
import { EventCardComponent } from '../../components/EventCardComponent'
import { EventsNavigatorRoutesProps } from '../../routes/AppRoutes/EventsRoutes'
import { fetchEvents } from '../../services/events/eventService'
import { Queries } from '../../services/query'

export function EventsListScreen() {
    const navigation = useNavigation<EventsNavigatorRoutesProps>()

    const { data: events } = useQuery(Queries.GET_EVENTS, () => {
        return fetchEvents()
    })

    console.log(events)

    return (
        <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 30 }}>
            <FlatList
                data={events}
                renderItem={({ item }) => (
                    <EventCardComponent
                        key={item.id}
                        onPress={() =>
                            navigation.navigate('eventDetails', {
                                ...events[0],
                            })
                        }
                        {...item}
                    />
                )}
                ItemSeparatorComponent={() => (
                    <View style={{ marginVertical: 6 }}></View>
                )}
            />
        </View>
    )
}
