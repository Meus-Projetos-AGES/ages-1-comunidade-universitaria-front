import { useNavigation } from '@react-navigation/native'
import { useContext, useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useQuery } from 'react-query'
import { EventCardComponent } from '../../../components/EventCardComponent'
import { AuthContext } from '../../../contexts/AuthContext'
import { EventsContext } from '../../../contexts/EventsContext'
import useDebounce from '../../../hooks/useDebounce'
import { useFirstEventsOfMonth } from '../../../hooks/useFirstEventsOfMonth'
import { ProfileNavigatorRoutesProps } from '../../../routes/AppRoutes/ProfileRoutes'
import { fetchEvents } from '../../../services/events/eventService'
import { Queries } from '../../../services/query'
import { TagsContext } from '../../../contexts/TagsContext'
import { IEvent } from '../../../shared/IEvent'

export function MyEventsScreen() {
  const navigation = useNavigation<ProfileNavigatorRoutesProps>()
  const { searchField } = useContext(EventsContext)
  const debounceSearchField = useDebounce(searchField)
  const { selectedTags } = useContext(TagsContext)
  const { userData } = useContext(AuthContext)
  const [eventsFiltered, setEventsFiltered] = useState<IEvent[] | null>(null)

  const { data: events } = useQuery(
    [Queries.GET_EVENTS, 'myEvents', debounceSearchField],
    () =>
      fetchEvents({ creatorId: userData.userId, search: debounceSearchField }),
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
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <EventCardComponent
            key={item.eventId}
            onPress={() =>
              navigation.navigate('myEventsDetails', {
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
