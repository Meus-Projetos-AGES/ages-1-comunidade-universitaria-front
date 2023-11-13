import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { useContext, useState } from 'react'
import { View } from 'react-native'
import { ActionsBarComponent } from '../../../components/ActionsBarComponent'
import { FilterByTagsComponent } from '../../../components/FilterByTagsComponent'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { EventsContext } from '../../../contexts/EventsContext'
import { CadastroEvento } from '../../../screens/CadastroEvento'
import { ChooseTagsScreen } from '../../../screens/ChooseTagsScreen'
import EventDetailsScreen from '../../../screens/EventDetailsScreen'
import { IEvent } from '../../../shared/IEvent'
import { EventsAllListScreen } from '../../../screens/EventsAllListScreen'
import EventsListRoutes from './EventsListRoutes'
import { MyEventsScreen } from '../../../screens/Profile/MyEventsScreen'

export type EventsRoutes = {
  eventList: undefined
  eventDetails: { eventId: IEvent['eventId'] }
  createEvent: undefined
  chooseTags: undefined
  editEvents: undefined
}

export type EventsNavigatorRoutesProps = NativeStackNavigationProp<EventsRoutes>

const { Navigator, Screen } = createNativeStackNavigator<EventsRoutes>()

export default function EventsRoutes() {
  const navigation = useNavigation<EventsNavigatorRoutesProps>()
  const [filterIsOn, setFilterIsOn] = useState<boolean>(false)
  const { searchField, setSearchField } = useContext(EventsContext)

  return (
    <Navigator
      screenOptions={{ headerShown: true, gestureDirection: 'horizontal' }}
      initialRouteName="eventList"
    >
      <Screen
        name="eventList"
        component={EventsAllListScreen}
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
        component={CadastroEvento}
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
        name="editEvents"
        component={MyEventsScreen}
        options={{ headerShown: false }}
      />
    </Navigator>
  )
}
