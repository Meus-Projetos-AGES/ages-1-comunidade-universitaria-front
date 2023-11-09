import { useNavigation } from '@react-navigation/native'
import { useCallback, useContext } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { useQuery } from 'react-query'
import { EventCardComponent } from '../../../../components/EventCardComponent'
import { AuthContext } from '../../../../contexts/AuthContext'
import { useFirstEventsOfMonth } from '../../../../hooks/useFirstEventsOfMonth'
import { EventsNavigatorRoutesProps } from '../../../../routes/AppRoutes/EventsRoutes'
import { fetchEvents } from '../../../../services/events/eventService'
import { Queries, queryClient } from '../../../../services/query'

export function ActiveTicketsScreen() {
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const { userData } = useContext(AuthContext)

  const { data: events, isLoading } = useQuery(
    [Queries.GET_EVENTS, 'subscribed'],
    () =>
      fetchEvents({
        userId: userData.userId,
        past: false,
      }),
    {
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
      cacheTime: 1000 * 60 * 60 * 48, // 48 hours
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
