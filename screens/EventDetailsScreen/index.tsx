/* eslint-disable @typescript-eslint/no-misused-promises */
import { useNavigation, useRoute } from '@react-navigation/native'
import { useCallback, useContext, useEffect, useState } from 'react'
import {
  Dimensions,
  Image,
  Keyboard,
  RefreshControl,
  ScrollView,
  Share,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { IconButton, Portal, useTheme } from 'react-native-paper'
import { useQuery } from 'react-query'
import { ButtonComponent } from '../../components/ButtonComponent'
import { AuthContext } from '../../contexts/AuthContext'
import { EventsContext } from '../../contexts/EventsContext'
import {
  EventsNavigatorRoutesProps,
  EventsRoutes,
} from '../../routes/AppRoutes/EventsRoutes'
import { fetchEventById, fetchEvents } from '../../services/events/eventService'
import { Queries, queryClient } from '../../services/query'
import { theme } from '../../theme'
import { EventDetailsComponent } from './components/EventDetailsComponent'
import { ModalSubscribeComponent } from './components/ModalSubscribeComponent'
import { SubscribedInfoComponent } from './components/SubscribedInfoComponent'
import { styles } from './styles'
// TODO: CHANGE THIS

const EventDetailsScreen = () => {
  const [visible, setVisible] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const showModal = () => setVisible(true)
  const hideModal = () => setVisible(false)
  const { colors } = useTheme<typeof theme>()
  const route = useRoute()
  const { eventId } = route.params as EventsRoutes['eventDetails']
  const { userData } = useContext(AuthContext)
  const { loading, subscribeEvent, unsubscribeEvent } =
    useContext(EventsContext)

  const navigation = useNavigation<EventsNavigatorRoutesProps>()

  async function handleToggleRSVP() {
    hideModal()
    if (subscribed) {
      await unsubscribeEvent(userData.userId, eventId)
      setSubscribed(!subscribed)
    } else {
      await subscribeEvent(userData.userId, eventId)
    }
    await queryClient.invalidateQueries(Queries.GET_EVENTS)
  }

  function showUserSubscribed() {
    if (subscribed) {
      return (
        <SubscribedInfoComponent content="Inscrito" icon_name="check-circle" />
      )
    }
  }

  const { data: userEvents, isLoading: isUserEventsLoading } = useQuery(
    [Queries.GET_EVENTS, 'userRSVP', userData.userId],
    () =>
      fetchEvents({
        userId: userData.userId,
      }),
    {
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
    },
  )

  useEffect(() => {
    setSubscribed(
      userEvents?.filter(({ eventId: id }) => id == eventId).length > 0,
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userEvents])

  const { data: event, isLoading } = useQuery(
    [Queries.GET_EVENT_BY_ID, eventId],
    () => fetchEventById(eventId),
    {
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
      cacheTime: 1000 * 60 * 60 * 48, // 48 hours
      onError: () => {
        alert('Erro ao carregar evento!')
        navigation.goBack()
      },
    },
  )

  const isEventCreator = userData.userId === event?.creatorId

  const onRefresh = useCallback(
    () =>
      void queryClient.invalidateQueries([Queries.GET_EVENT_BY_ID, eventId]),
    [eventId],
  )

  const editEventScreen = () => {
    navigation.navigate('eventList')
  }

  const dismissKeyboard = () => {
    Keyboard.dismiss()
  }

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <ScrollView
        style={{
          backgroundColor: colors.background,
        }}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'space-between',
        }}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
        }
      >
        <Portal>
          {!isLoading && !isUserEventsLoading && (
            <ModalSubscribeComponent
              isUserSubscribed={subscribed}
              visible={visible}
              // eslint-disable-next-line @typescript-eslint/no-misused-promises
              onEngage={handleToggleRSVP}
              onDismiss={hideModal}
              eventDetails={event}
            />
          )}
        </Portal>
        <View>
          <Image
            style={{
              width: '100%',
              height: Math.max(Dimensions.get('window').height * 0.1, 200),
            }}
            source={event?.photoURL ? { uri: event.photoURL } : undefined}
          />
          <IconButton
            icon="keyboard-backspace"
            size={20}
            iconColor={colors.primary}
            onPress={navigation.goBack}
            style={{
              position: 'absolute',
              top: 50,
              left: 20,
              backgroundColor: colors.lightBlue,
            }}
          />
          <IconButton
            icon="share-variant"
            iconColor={colors.primary}
            size={20}
            onPress={() => {
              // TODO: URL
              void Share.share({
                url: event.title,
                title: event.title,
                message: event.description,
              })
            }}
            style={{
              position: 'absolute',
              top: 50,
              right: 20,
              backgroundColor: colors.lightBlue,
            }}
          />
        </View>
        <View
          style={{
            flex: 1,
            paddingTop: 20,
            paddingHorizontal: 30,
          }}
        >
          {showUserSubscribed()}
          <EventDetailsComponent {...event} />
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            paddingHorizontal: 20,
            alignItems: 'flex-end',
          }}
        >
          {isUserEventsLoading || isLoading ? (
            <></>
          ) : isEventCreator ? (
            <ButtonComponent
              content="Editar Informações"
              onPress={editEventScreen}
              mode={'contained'}
            />
          ) : (
            <ButtonComponent
              content={subscribed ? 'Cancelar inscrição' : 'Inscrever-se'}
              customButtonStyles={
                subscribed
                  ? styles.callToActionUnsubscribe
                  : styles.callToActionSubscribe
              }
              customTextStyles={{
                color: subscribed ? '#C40000' : colors.secondary,
              }}
              isLoading={loading}
              onPress={showModal}
              mode={'contained'}
            />
          )}
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  )
}

export default EventDetailsScreen
