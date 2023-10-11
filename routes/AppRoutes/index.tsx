import {
    BottomTabNavigationProp,
    createBottomTabNavigator,
} from '@react-navigation/bottom-tabs'
import { useTheme } from 'react-native-paper'
import { HeaderComponent } from '../../components/HeaderComponent'
import { HomeScreen } from '../../screens/HomeScreen'
import { ProfileScreen } from '../../screens/ProfileScreen'
import { theme } from '../../theme'
import EventsRoutes from './EventsRoutes'
import GroupsRoutes from './GroupsRoutes'
import { HomeIcon } from '../../assets/HomeIcon'
import { GroupsIcon } from '../../assets/GroupsIcon'
import { EventsIcon } from '../../assets/EventsIcon'
import { AccountIcon } from '../../assets/AccountIcon'
import { EventProvider } from '../../contexts/EventsContext'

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
                component={HomeScreen}
                options={{
                    header: () => (
                        <HeaderComponent title="Olá, Universitário" />
                    ),
                    tabBarIcon: ({ color }) => (
                        <HomeIcon width={32} height={32} color={color} />
                    ),
                }}
            />
            <Screen
                name="groups"
                component={GroupsRoutes}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color }) => (
                        <GroupsIcon width={32} height={32} color={color} />
                    ),
                }}
            />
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
                    <EventProvider>
                        <EventsRoutes />
                    </EventProvider>
                )}
            </Screen>
            <Screen
                name="profile"
                component={ProfileScreen}
                options={{
                    header: () => <HeaderComponent title="Perfil" />,
                    tabBarIcon: ({ color }) => (
                        <AccountIcon width={32} height={32} color={color} />
                    ),
                }}
            />
        </Navigator>
    )
}
