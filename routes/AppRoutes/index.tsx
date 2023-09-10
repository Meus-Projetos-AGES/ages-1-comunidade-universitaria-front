import { useTheme } from 'react-native-paper'
import {
    BottomTabNavigationProp,
    createBottomTabNavigator,
} from '@react-navigation/bottom-tabs'
import { HeaderComponent } from '../../components/HeaderComponent'
import { HomeScreen } from '../../screens/HomeScreen'
import { HomeIcon } from '../../assets/HomeIcon'
import { EventsIcon } from '../../assets/EventsIcon'
import { AccountIcon } from '../../assets/AccountIcon'
import { GroupsIcon } from '../../assets/GroupsIcon'
import CadastroEvento from '../../screens/CadastroEvento'

type GeneralAppRoutes = {
    home: undefined
    groups: undefined
    events: undefined
    profile: undefined
}

export type AppNavigatorRoutesProps = BottomTabNavigationProp<GeneralAppRoutes>

const { Navigator, Screen } = createBottomTabNavigator<GeneralAppRoutes>()

export default function AppRoutes() {
    const { colors } = useTheme()

    return (
        <Navigator
            screenOptions={{
                headerShown: true,
                tabBarShowLabel: false,
                tabBarHideOnKeyboard: true,
                tabBarActiveTintColor: colors.primary,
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
                    header: () => <HeaderComponent title="Olá, Eduardo" />,
                    tabBarIcon: ({ color }) => (
                        <HomeIcon width={32} height={32} color={color} />
                    ),
                }}
            />
            <Screen
                name="groups"
                component={HomeScreen}
                options={{
                    header: () => <HeaderComponent title="Grupos" />,
                    tabBarIcon: ({ color }) => (
                        <GroupsIcon width={32} height={32} color={color} />
                    ),
                }}
            />
            <Screen
                name="events"
                component={CadastroEvento}
                options={{
                    header: () => <HeaderComponent title="Eventos" />,
                    tabBarIcon: ({ color }) => (
                        <EventsIcon width={32} height={32} color={color} />
                    ),
                }}
            />
            <Screen
                name="profile"
                component={HomeScreen}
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
