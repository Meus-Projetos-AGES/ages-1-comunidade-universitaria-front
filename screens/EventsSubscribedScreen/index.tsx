import { useNavigation } from '@react-navigation/native'
import { useCallback, useContext, useEffect, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { useQuery } from 'react-query'
import { EventCardComponent } from '../../components/EventCardComponent'
import { EventsContext } from '../../contexts/EventsContext'
import useDebounce from '../../hooks/useDebounce'
import { EventsNavigatorRoutesProps } from '../../routes/AppRoutes/EventsRoutes'
import { fetchEvents } from '../../services/events/eventService'
import { Queries, queryClient } from '../../services/query'
import { TagsContext } from '../../contexts/TagsContext'
import { IEvent } from '../../shared/IEvent'
import { useFirstEventsOfMonth } from '../../hooks/useFirstEventsOfMonth'
import { AuthContext } from '../../contexts/AuthContext'

export function EventsSubscribedListScreen() {
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const { searchField } = useContext(EventsContext)
  const { selectedTags } = useContext(TagsContext)
  const [eventsFiltered, setEventsFiltered] = useState<IEvent[] | null>(null)
  const { userData } = useContext(AuthContext)

  const debounceSearchField = useDebounce(searchField)

  const { data: events, isLoading } = useQuery(
    [Queries.GET_EVENTS, 'subscribed', debounceSearchField],
    () =>
      fetchEvents({
        search: debounceSearchField,
        userId: userData.userId,
      }),
    {
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
      cacheTime: 1000 * 60 * 60 * 48, // 48 hours
    },
  )

  const eventsByTags = () => {
    if (!events) return []

    return events.filter((event) => {
      const tagsIds = event.tags.map((tag) => {
        return tag.tagId
      })

      const selectIntersectionWithEvent = tagsIds.filter((tagId) => {
        return selectedTags.find((selectedTag) => selectedTag === tagId)
      })

      if (selectIntersectionWithEvent.length > 0) {
        return true
      }
    })
  }

  useEffect(() => {
    setEventsFiltered(eventsByTags())
  }, [selectedTags])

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
        data={selectedTags.length > 0 ? eventsFiltered : events}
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
