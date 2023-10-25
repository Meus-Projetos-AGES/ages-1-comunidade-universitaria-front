import {
  BottomTabNavigationProp,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs'
import { useContext } from 'react'
import { useTheme } from 'react-native-paper'
import { AccountIcon } from '../../assets/AccountIcon'
import { EventsIcon } from '../../assets/EventsIcon'
import { GroupsIcon } from '../../assets/GroupsIcon'
import { HomeIcon } from '../../assets/HomeIcon'
import { HeaderComponent } from '../../components/HeaderComponent'
import { AuthContext } from '../../contexts/AuthContext'
import { EventsProvider } from '../../contexts/EventsContext'
import { GroupsProvider } from '../../contexts/GroupsContext'
import { TagsProvider } from '../../contexts/TagsContext'
import { HomeScreen } from '../../screens/HomeScreen'
import { theme } from '../../theme'
import EventsRoutes from './EventsRoutes'
import GroupsRoutes from './GroupsRoutes'
import { ProfileRoutes } from './ProfileRoutes'
import { ModalSubscribeComponent } from '../../screens/EventDetailsScreen/components/ModalSubscribeComponent' //Adicionado para facilitar o desenvolvimento

type GeneralAppRoutes = {
  home: undefined
  groups: undefined
  events: undefined
  profile: undefined
}

export type AppNavigatorRoutesProps = BottomTabNavigationProp<GeneralAppRoutes>

const { Navigator, Screen } = createBottomTabNavigator<GeneralAppRoutes>()

export default function AppRoutes() {
  const { colors } = useTheme<typeof theme>()
  const { userData } = useContext(AuthContext)
  const { firstName } = userData

  return (
    <Navigator
      screenOptions={{
        headerShown: true,
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#aaa',
        tabBarStyle: {
          backgroundColor: 'white',
          height: 70,
          elevation: 0,
          borderTopWidth: 0,
          paddingBottom: 0,
        },
      }}
      sceneContainerStyle={{
        backgroundColor: 'white',
      }}
      initialRouteName="home"
    >
      <Screen
        name="home"
        component={ModalSubscribeComponent} //Adicionado para facilitar o desenvolviemnto do modal 
        options={{
          header: () => <HeaderComponent title={'Olá, ' + firstName} />,
          tabBarIcon: ({ color }) => (
            <HomeIcon width={32} height={32} color={color} />
          ),
        }}
      />
      <Screen
        name="groups"
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <GroupsIcon width={32} height={32} color={color} />
          ),
        }}
      >
        {() => (
          <GroupsProvider>
            <GroupsRoutes />
          </GroupsProvider>
        )}
      </Screen>
      <Screen
        name="events"
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <EventsIcon width={32} height={32} color={color} />
          ),
        }}
      >
        {() => (
          <EventsProvider>
            <TagsProvider>
              <EventsRoutes />
            </TagsProvider>
          </EventsProvider>
        )}
      </Screen>
      <Screen
        name="profile"
        component={ProfileRoutes}
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <AccountIcon width={32} height={32} color={color} />
          ),
        }}
      />
    </Navigator>
  )
}
