import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { useContext, useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { View } from 'react-native'
import { ActionsBarComponent } from '../../../components/ActionsBarComponent'
import { FilterByTagsComponent } from '../../../components/FilterByTagsComponent'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { EventsContext } from '../../../contexts/EventsContext'
import { ChooseTagsScreen } from '../../../screens/ChooseTagsScreen'
import { CreateEventScreen } from '../../../screens/CreateEventScreen'
import EventDetailsScreen from '../../../screens/EventDetailsScreen'
import { ICreateEvent } from '../../../shared/ICreateEvent'
import { IEvent } from '../../../shared/IEvent'
import { createEventSchema } from '../../../utils/schemas/createEventSchema'
import EventsListRoutes from './EventsListRoutes'
import { EditEventScreen } from '../../../screens/EditEventScreen'

export type EventsRoutes = {
  eventList: undefined
  eventDetails: { eventId: IEvent['eventId'] }
  createEvent: undefined
  chooseTags: undefined
  editEvent: { eventId: IEvent['eventId'] }
}

export type EventsNavigatorRoutesProps = NativeStackNavigationProp<EventsRoutes>

const { Navigator, Screen } = createNativeStackNavigator<EventsRoutes>()

export default function EventsRoutes() {
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const [filterIsOn, setFilterIsOn] = useState<boolean>(false)
  const { searchField, setSearchField } = useContext(EventsContext)
  const methods = useForm<ICreateEvent>({
    defaultValues: {
      date: new Date(),
      time: new Date(),
      createEventPriceSchema: { isFree: true },
    },
    resolver: zodResolver(createEventSchema),
    mode: 'all',
  })

  return (
    <FormProvider {...methods}>
      <Navigator
        screenOptions={{ headerShown: true, gestureDirection: 'horizontal' }}
        initialRouteName="eventList"
      >
        <Screen
          name="eventList"
          component={EventsListRoutes}
          options={{
            header: () => (
              <View>
                <HeaderComponent title="Eventos" />
                <ActionsBarComponent
                  actionsButtons={[
                    {
                      name: 'filter',
                      navigationFunction: () => setFilterIsOn(!filterIsOn),
                    },
                    {
                      name: 'plus',
                      navigationFunction: () =>
                        navigation.navigate('createEvent'),
                    },
                  ]}
                  searchBarOptions={{
                    query: searchField,
                    onChangeText: (currentQuery: string) =>
                      setSearchField(currentQuery),
                  }}
                />
                {filterIsOn ? (
                  <FilterByTagsComponent
                    navigationFunction={() => {
                      navigation.navigate('chooseTags')
                    }}
                  />
                ) : null}
              </View>
            ),
          }}
        />
        <Screen
          name="eventDetails"
          component={EventDetailsScreen}
          options={{ headerShown: false }}
        />
        <Screen
          name="createEvent"
          component={CreateEventScreen}
          options={{
            header: () => (
              <HeaderComponent
                title="Criar evento"
                canGoBack
                goBackFunction={() => navigation.navigate('eventList')}
              />
            ),
          }}
        />
        <Screen
          name="chooseTags"
          component={ChooseTagsScreen}
          options={{
            header: () => (
              <HeaderComponent
                title="Escolha de Tags"
                canGoBack
                goBackFunction={() => navigation.navigate('eventList')}
              />
            ),
          }}
        />
        <Screen
          name="editEvent"
          component={EditEventScreen}
          options={{
            header: () => (
              <HeaderComponent
                title="Editar Evento"
                canGoBack
                goBackFunction={() => navigation.navigate('eventList')}
              />
            ),
          }}
        />
      </Navigator>
    </FormProvider>
  )
}
