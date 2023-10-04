import {
    BottomTabNavigationProp,
    createBottomTabNavigator,
} from '@react-navigation/bottom-tabs'
import { useTheme } from 'react-native-paper'
import { HeaderComponent } from '../../components/HeaderComponent'
import { AccountIcon } from '../../components/assets/AccountIcon'
import { EventsIcon } from '../../components/assets/EventsIcon'
import { GroupsIcon } from '../../components/assets/GroupsIcon'
import { HomeIcon } from '../../components/assets/HomeIcon'
import { GroupScreen } from '../../screens/GroupScreen'
import { HomeScreen } from '../../screens/HomeScreen'
import { ProfileScreen } from '../../screens/ProfileScreen'
import { theme } from '../../theme'
import EventsRoutes from './EventsRoutes'
import GroupsRoutes from './GroupsRoutes'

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
                component={EventsRoutes}
                options={{
                    headerShown: false,
                    tabBarIcon: ({ color }) => (
                        <EventsIcon width={32} height={32} color={color} />
                    ),
                }}
            />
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
