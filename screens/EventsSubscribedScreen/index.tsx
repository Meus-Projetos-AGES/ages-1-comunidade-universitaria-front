import { useNavigation } from '@react-navigation/native'
import { useCallback, useContext } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { useQuery } from 'react-query'
import { EventCardComponent } from '../../components/EventCardComponent'
import { EventsNavigatorRoutesProps } from '../../routes/AppRoutes/EventsRoutes'
import { fetchEvents } from '../../services/events/eventService'
import { Queries, queryClient } from '../../services/query'
import { EventsContext } from '../../contexts/EventsContext'
import { useFirstEventsOfMonth } from '../../hooks/useFirstEventsOfMonth'

export function EventsSubscribedListScreen() {
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const { searchField } = useContext(EventsContext)

  const { data: events, isLoading } = useQuery(
    [Queries.GET_EVENTS, 'subscribed', searchField],
    () => fetchEvents(searchField),
    {
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
    },
  )

  const onRefresh = useCallback(
    () => void queryClient.invalidateQueries(Queries.GET_EVENTS),
    [],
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
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
        }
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
