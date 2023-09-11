import {
    BottomTabNavigationProp,
    createBottomTabNavigator,
} from '@react-navigation/bottom-tabs'
import { useTheme } from 'react-native-paper'
import { AccountIcon } from '../../assets/AccountIcon'
import { EventsIcon } from '../../assets/EventsIcon'
import { GroupsIcon } from '../../assets/GroupsIcon'
import { HomeIcon } from '../../assets/HomeIcon'
import { HeaderComponent } from '../../components/HeaderComponent'
import Cadastro_evento from '../../screens/CadastroEvento'
import { HomeScreen } from '../../screens/HomeScreen'
import { theme } from '../../theme'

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
                component={Cadastro_evento}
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
