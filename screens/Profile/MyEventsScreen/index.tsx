import { useNavigation } from '@react-navigation/native'
import { FlatList, View } from 'react-native'
import { EventCardComponent } from '../../../components/EventCardComponent'
import { useQuery } from 'react-query'
import useDebounce from '../../../hooks/useDebounce'
import { EventsContext } from '../../../contexts/EventsContext'
import { useContext } from 'react'
import { Queries } from '../../../services/query'
import { fetchEvents } from '../../../services/events/eventService'
import { useFirstEventsOfMonth } from '../../../hooks/useFirstEventsOfMonth'
import { EventsNavigatorRoutesProps } from '../../../routes/AppRoutes/EventsRoutes'

export function MyEventsScreen() {
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const { searchField } = useContext(EventsContext)
  const debounceSearchField = useDebounce(searchField)

  const { data: events } = useQuery(
    [Queries.GET_EVENTS, 'all', debounceSearchField],
    () => fetchEvents({ search: debounceSearchField }),
    {
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
    },
  )

  const firstEventsOfMonth = useFirstEventsOfMonth(events)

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
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <EventCardComponent
            key={item.eventId}
            onPress={() =>
              navigation.navigate('eventDetails', {
                eventId: item.eventId,
              })
            }
            firstEventOfMonth={firstEventsOfMonth.includes(item.eventId)}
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
