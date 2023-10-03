import { useNavigation, useRoute } from '@react-navigation/native'
import { useCallback } from 'react'
import {
    Dimensions,
    Image,
    Keyboard,
    RefreshControl,
    ScrollView,
    Share,
    TouchableWithoutFeedback,
    View,
} from 'react-native'
import { IconButton, useTheme } from 'react-native-paper'
import { useQuery } from 'react-query'
import { ButtonComponent } from '../../components/ButtonComponent'
import { AppNavigatorRoutesProps } from '../../routes/AppRoutes'
import { EventsRoutes } from '../../routes/AppRoutes/EventsRoutes'
import { fetchEventById } from '../../services/events/eventService'
import { Queries, queryClient } from '../../services/query'
import { customColors, theme } from '../../theme'
import { EventDetailsComponent } from './components/EventDetailsComponent'
import { styles } from './styles'

// TODO: CHANGE THIS
const isEventOwner = false
const isUserSubscribed = false

const EventDetailsScreen = () => {
    const route = useRoute()
    const { eventId } = route.params as EventsRoutes['eventDetails']

    const { colors } = useTheme<typeof theme>()
    const navigation = useNavigation<AppNavigatorRoutesProps>()

    const { data: event, isLoading } = useQuery(
        [Queries.GET_EVENT_BY_ID, eventId],
        () => fetchEventById(eventId),
        {
            refetchOnWindowFocus: true,
            staleTime: 1000 * 60 * 2, // 2 minutes
            onError: () => {
                alert('Erro ao carregar evento!')
                navigation.goBack()
            },
        },
    )

    const onRefresh = useCallback(
        () =>
            void queryClient.invalidateQueries([
                Queries.GET_EVENT_BY_ID,
                eventId,
            ]),
        [eventId],
    )

    const editEventScreen = () => {
        navigation.navigate('home')
    }

    const dismissKeyboard = () => {
        Keyboard.dismiss()
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView
                style={{ backgroundColor: colors.background }}
                refreshControl={
                    <RefreshControl
                        refreshing={isLoading}
                        onRefresh={onRefresh}
                    />
                }
            >
                <View>
                    <Image
                        style={{
                            width: '100%',
                            height: Math.max(
                                Dimensions.get('window').height * 0.15,
                                200,
                            ),
                        }}
                        source={
                            event?.photoURL
                                ? { uri: event.photoURL }
                                : undefined
                        }
                    />
                    <IconButton
                        icon="keyboard-backspace"
                        size={20}
                        iconColor={colors.primary}
                        onPress={navigation.goBack}
                        style={{
                            position: 'absolute',
                            top: 10,
                            left: 20,
                            backgroundColor: customColors.lightBlue,
                        }}
                    />
                    <IconButton
                        icon="share-variant"
                        iconColor={colors.primary}
                        size={20}
                        onPress={() => {
                            // TODO: URL
                            void Share.share({
                                url: event.title,
                                title: event.title,
                                message: event.description,
                            })
                        }}
                        style={{
                            position: 'absolute',
                            top: 10,
                            right: 20,
                            backgroundColor: customColors.lightBlue,
                        }}
                    />
                </View>
                <View
                    style={{
                        backgroundColor: colors.background,
                        paddingHorizontal: 30,
                    }}
                >
                    <View style={{ paddingTop: 20 }}>
                        <EventDetailsComponent {...event} />
                    </View>
                    <View style={{ paddingRight: 70 }}>
                        <View style={styles.informationButtonsWrapper}>
                            <View style={styles.circleStyle}>
                                <IconButton
                                    icon={'thumb-up'}
                                    size={20}
                                    iconColor={colors.primary}
                                    style={{
                                        backgroundColor: customColors.lightBlue,
                                    }}
                                    onPress={() => {
                                        console.log('oi')
                                    }}
                                />
                            </View>
                            {isEventOwner ? (
                                <ButtonComponent
                                    content="Editar Informações"
                                    onPress={editEventScreen}
                                    mode={'contained'}
                                />
                            ) : (
                                <ButtonComponent
                                    content={
                                        isUserSubscribed
                                            ? 'Inscrito'
                                            : 'Inscrever-se'
                                    }
                                    onPress={() => {
                                        console.log('TODO')
                                    }}
                                    mode={'contained'}
                                />
                            )}
                        </View>
                    </View>
                </View>
            </ScrollView>
        </TouchableWithoutFeedback>
    )
}

export default EventDetailsScreen
