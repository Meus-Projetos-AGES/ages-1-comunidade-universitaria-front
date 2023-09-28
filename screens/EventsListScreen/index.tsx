import { useNavigation } from '@react-navigation/native'
import { FlatList, View } from 'react-native'
import { events } from '../../components/assets/mocks/events'
import { EventCardComponent } from '../../components/EventCardComponent'
import { EventsNavigatorRoutesProps } from '../../routes/AppRoutes/EventsRoutes'
import { fetchEvents } from '../../services/events/eventService'
import { useEffect, useState } from 'react'
import { IEvent } from '../../shared/IEvent'

export function EventsListScreen() {
    const navigation = useNavigation<EventsNavigatorRoutesProps>()
    const [eventsData, setEventsData] = useState<IEvent[]>([])

    useEffect(() => {
        // eslint-disable-next-line no-extra-semi
        ;(async () => {
            const res = await fetchEvents()
            setEventsData(res)
        })()
    }, [])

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
