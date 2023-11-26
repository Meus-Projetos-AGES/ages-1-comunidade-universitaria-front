import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { AccountInfoScreen } from '../../../screens/Profile/AccountInfoScreen'
import { ProfileScreen } from '../../../screens/Profile/ProfileScreen'
import { SettingsScreen } from '../../../screens/Profile/SettingsScreen'
import TicketsRoutes from './TicketsRoutes'
import { MyEventsScreen } from '../../../screens/Profile/MyEventsScreen'
import EventDetailsScreen from '../../../screens/EventDetailsScreen'
import { IEvent } from '../../../shared/IEvent'
import { ActionsBarComponent } from '../../../components/ActionsBarComponent'
import { useContext } from 'react'
import { EventsContext } from '../../../contexts/EventsContext'
import { View } from 'react-native'
import { EditEventScreen } from '../../../screens/EditEventScreen'

export type ProfileRoutes = {
  profileInfo: undefined
  accountInfo: undefined
  myEvents: undefined
  settings: undefined
  tickets: undefined
  eventDetails: { eventId: IEvent['eventId'] }
  editEvent: { eventId: IEvent['eventId'] }
}

export type ProfileNavigatorRoutesProps =
  NativeStackNavigationProp<ProfileRoutes>

const { Navigator, Screen } = createNativeStackNavigator<ProfileRoutes>()

export function ProfileRoutes() {
  const { searchField, setSearchField } = useContext(EventsContext)
  const navigation = useNavigation<ProfileNavigatorRoutesProps>()

  return (
    <Navigator
      screenOptions={{ headerShown: true }}
      initialRouteName="profileInfo"
    >
      <Screen
        name="profileInfo"
        component={ProfileScreen}
        options={{
          header: () => <HeaderComponent title="Perfil" />,
        }}
      />
      <Screen
        name="accountInfo"
        component={AccountInfoScreen}
        options={{
          header: () => (
            <HeaderComponent
              title="Informações"
              canGoBack
              goBackFunction={() => navigation.navigate('profileInfo')}
            />
          ),
        }}
      />
      <Screen
        name="myEvents"
        component={MyEventsScreen}
        options={{
          header: () => (
            <>
              <HeaderComponent
                title="Meus Eventos"
                canGoBack
                goBackFunction={() => navigation.navigate('profileInfo')}
              />
              <View
                style={{
                  paddingRight: 20,
                  paddingTop: 20,
                  backgroundColor: '#fff',
                }}
              >
                <ActionsBarComponent
                  searchBarOptions={{
                    query: searchField,
                    onChangeText: (currentQuery: string) =>
                      setSearchField(currentQuery),
                  }}
                />
              </View>
            </>
          ),
        }}
      />
      <Screen
        name="settings"
        component={SettingsScreen}
        options={{
          header: () => (
            <HeaderComponent
              title="Configurações"
              canGoBack
              goBackFunction={() => navigation.navigate('profileInfo')}
            />
          ),
        }}
      />
      <Screen
        name="tickets"
        component={TicketsRoutes}
        options={{
          header: () => (
            <HeaderComponent
              title="Meus Ingressos"
              canGoBack
              goBackFunction={() => navigation.navigate('profileInfo')}
            />
          ),
        }}
      />
      <Screen
        name="eventDetails"
        component={EventDetailsScreen}
        options={{ headerShown: false }}
      />
      <Screen
        name="editEvent"
        component={EditEventScreen}
        options={{
          header: () => (
            <HeaderComponent
              title="Editar Evento"
              canGoBack
              goBackFunction={() => navigation.navigate('myEvents')}
            />
          ),
        }}
      />
    </Navigator>
  )
}
