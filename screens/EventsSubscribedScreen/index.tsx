import { useNavigation } from '@react-navigation/native'
import { FlatList, View } from 'react-native'
import { events } from '../../assets/mocks/events'
import { EventCardComponent } from '../../components/EventCardComponent'
import { EventsNavigatorRoutesProps } from '../../routes/AppRoutes/EventsRoutes'

export function EventsSubscribedListScreen() {
    const navigation = useNavigation<EventsNavigatorRoutesProps>()

    return (
        <View
            style={{
                flex: 1,
                paddingHorizontal: 20,
                paddingTop: 30,
            }}
        >
            <FlatList
                data={events}
                renderItem={({ item }) => (
                    <EventCardComponent
                        key={item.eventId}
                        onPress={() =>
                            navigation.navigate('eventDetails', events[0])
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
