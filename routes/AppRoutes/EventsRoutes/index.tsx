import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { useEffect, useState } from 'react'
import { View } from 'react-native'
import { ActionsBarComponent } from '../../../components/ActionsBarComponent'
import { FilterComponent } from '../../../components/FilterComponent'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { CadastroEvento } from '../../../screens/CadastroEvento'
import EventDetailsScreen from '../../../screens/EventDetailsScreen'
import { IEvent } from '../../../shared/IEvent'
import EventsListRoutes from './EventsListRoutes'

export type EventsRoutes = {
    eventList: undefined
    eventDetails: { eventId: IEvent['eventId'] }
    createEvent: undefined
}

export type EventsNavigatorRoutesProps = NativeStackNavigationProp<EventsRoutes>

const { Navigator, Screen } = createNativeStackNavigator<EventsRoutes>()

export default function EventsRoutes() {
    const navigation = useNavigation<EventsNavigatorRoutesProps>()
    const [filterIsOn, setFilterIsOn] = useState<boolean>(false)
    const [query, setQuery] = useState<string>()

    useEffect(() => {
        const timer = setTimeout(() => {}, 2000)

        return () => clearTimeout(timer)
    }, [query])

    return (
        <Navigator
            screenOptions={{ headerShown: true }}
            initialRouteName="eventList"
        >
            <Screen
                name="eventList"
                options={{
                    header: () => (
                        <View style={{ paddingBottom: 20 }}>
                            <HeaderComponent title="Eventos" />
                            <ActionsBarComponent
                                actionsButtons={[
                                    {
                                        name: 'filter',
                                        navigationFunction: () =>
                                            setFilterIsOn(!filterIsOn),
                                    },
                                    {
                                        name: 'plus',
                                        navigationFunction: () =>
                                            navigation.navigate('createEvent'),
                                    },
                                ]}
                                searchBarOptions={{
                                    query,
                                    onChangeText: (currentQuery: string) =>
                                        setQuery(currentQuery),
                                }}
                            />
                            {filterIsOn ? (
                                <FilterComponent
                                    tags={[
                                        {
                                            content: 'Esporte',
                                            isSelected: true,
                                            onPress: () => {},
                                        },
                                    ]}
                                />
                            ) : null}
                        </View>
                    ),
                }}
                component={EventsListRoutes}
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
