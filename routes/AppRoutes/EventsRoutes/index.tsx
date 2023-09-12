import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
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
    return (
        <Navigator
            screenOptions={{ headerShown: false }}
            initialRouteName="eventList"
        >
            <Screen name="eventList" component={EventsListScreen} />
            <Screen name="eventDetails" component={EventsListScreen} />
            <Screen name="createEvent" component={EventsListScreen} />
        </Navigator>
    )
}
