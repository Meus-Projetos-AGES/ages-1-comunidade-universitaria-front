import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { useTheme } from 'react-native-paper'
import { EventsAllListScreen } from '../../../../screens/EventsAllListScreen'
import { EventsSubscribedListScreen } from '../../../../screens/EventsSubscribedScreen'
import { theme } from '../../../../theme'

type EventsListRoutes = {
    eventsAll: undefined
    eventsSubscribed: undefined
}

export type EventsListNavigatorRoutesProps =
    NativeStackNavigationProp<EventsListRoutes>

const { Navigator, Screen } = createMaterialTopTabNavigator<EventsListRoutes>()

export default function EventsListRoutes() {
    const { colors } = useTheme<typeof theme>()

    return (
        <Navigator
            screenOptions={{
                animationEnabled: true,
                tabBarLabelStyle: {
                    fontFamily: 'sora-medium',
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.gray400,
            }}
            initialRouteName="eventsAll"
        >
            <Screen
                name="eventsAll"
                options={{ tabBarLabel: 'Todos' }}
                component={EventsAllListScreen}
            />
            <Screen
                name="eventsSubscribed"
                options={{ tabBarLabel: 'Inscritos' }}
                component={EventsSubscribedListScreen}
            />
        </Navigator>
    )
}
