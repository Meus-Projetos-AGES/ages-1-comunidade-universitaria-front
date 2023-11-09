import { useNavigation } from '@react-navigation/native'
import { useCallback, useContext, useEffect, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { useQuery } from 'react-query'
import { EventCardComponent } from '../../components/EventCardComponent'
import { EventsContext } from '../../contexts/EventsContext'
import { TagsContext } from '../../contexts/TagsContext'
import useDebounce from '../../hooks/useDebounce'
import { useFirstEventsOfMonth } from '../../hooks/useFirstEventsOfMonth'
import { EventsNavigatorRoutesProps } from '../../routes/AppRoutes/EventsRoutes'
import { fetchEvents } from '../../services/events/eventService'
import { Queries, queryClient } from '../../services/query'
import { IEvent } from '../../shared/IEvent'

export function EventsAllListScreen() {
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const { searchField } = useContext(EventsContext)
  const { selectedTags } = useContext(TagsContext)
  const [eventsFiltered, setEventsFiltered] = useState<IEvent[] | null>(null)

  const debounceSearchField = useDebounce(searchField)

  const { data: events, isLoading } = useQuery(
    [Queries.GET_EVENTS, 'all', debounceSearchField],
    () => fetchEvents({ search: debounceSearchField, past: false }),
    {
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
