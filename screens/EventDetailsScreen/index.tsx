import { useNavigation, useRoute } from '@react-navigation/native'
import * as Clipboard from 'expo-clipboard'
import { useCallback } from 'react'
import {
    Dimensions,
    Image,
    Keyboard,
    RefreshControl,
    ScrollView,
    TouchableWithoutFeedback,
    View,
} from 'react-native'
import { IconButton, useTheme } from 'react-native-paper'
import { useQuery } from 'react-query'
import { ButtonComponent } from '../../components/ButtonComponent'
import { EventsRoutes } from '../../routes/AppRoutes/EventsRoutes'
import { fetchEventById } from '../../services/events/eventService'
import { Queries, queryClient } from '../../services/query'
import { theme } from '../../theme'
import { EventDetailsComponent } from './components/EventDetailsComponent'
import { styles } from './styles'

// TODO: CHANGE THIS
const isEventOwner = false
const isUserSubscribed = false

const EventDetailsScreen = () => {
    const route = useRoute()
    const { eventId } = route.params as EventsRoutes['eventDetails']

    const { colors } = useTheme<typeof theme>()
    const navigation = useNavigation()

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

    // const [isUserSubscribed, setIsSubscribed] = useState(false)

    // const currentUserId = 1
    // const isEventOwner = currentUserId === eventOwnerID

    // const showEditButton = useMemo(() => isEventOwner, [isEventOwner])

    // const toggleSubscriptionState = () => {
    //     setIsSubscribed(!isUserSubscribed)
    // }

    const editEventScreen = () => {
        //navigation.navigate('Home');
    }

    const copyToClipboard = async () => {
        const url = 'https://www.google.com/'
        await Clipboard.setStringAsync(url)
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
                                : require('../../assets/imageEventDetails.png')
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
                            backgroundColor: colors.lightBlue,
                        }}
                    />
                    <IconButton
                        icon="share-variant"
                        iconColor={colors.primary}
                        size={20}
                        onPress={() => {
                            void copyToClipboard()
                        }}
                        style={{
                            position: 'absolute',
                            top: 10,
                            right: 20,
                            backgroundColor: colors.lightBlue,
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
                                        backgroundColor: colors.lightBlue,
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
