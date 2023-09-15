import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { CadastroEvento } from '../../../screens/CadastroEvento'
import EventDetailsScreen from '../../../screens/EventDetailsScreen'
import { EventsListScreen } from '../../../screens/EventsListScreen'
import { IEvent } from '../../../shared/IEvent'

type EventsRoutes = {
    eventList: undefined
    eventDetails: IEvent
    createEvent: undefined
}

export type EventsNavigatorRoutesProps = NativeStackNavigationProp<EventsRoutes>

const { Navigator, Screen } = createNativeStackNavigator<EventsRoutes>()

export default function EventsRoutes() {
    const navigation = useNavigation<EventsNavigatorRoutesProps>()

    return (
        <Navigator
            screenOptions={{ headerShown: true }}
            initialRouteName="eventList"
        >
            <Screen
                name="eventList"
                component={EventsListScreen}
                options={{
                    header: () => (
                        <HeaderComponent
                            title="Eventos"
                            actionsButtons={[
                                {
                                    name: 'filter',
                                    navigationFunction: () => {},
                                },
                                {
                                    name: 'plus',
                                    navigationFunction: () =>
                                        navigation.navigate('createEvent'),
                                },
                            ]}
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
                name="createEvent"
                component={CadastroEvento}
                options={{
                    header: () => (
                        <HeaderComponent
                            title="Criar evento"
                            canGoBack
                            goBackFunction={() =>
                                navigation.navigate('eventList')
                            }
                        />
                    ),
                }}
            />
        </Navigator>
    )
}
