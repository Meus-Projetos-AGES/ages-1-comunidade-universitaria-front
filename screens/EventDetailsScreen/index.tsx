import { useNavigation } from '@react-navigation/native'
import * as Clipboard from 'expo-clipboard'
import { useEffect, useState } from 'react'
import {
    Dimensions,
    Image,
    Keyboard,
    ScrollView,
    TouchableWithoutFeedback,
    View,
} from 'react-native'
import { IconButton, useTheme } from 'react-native-paper'
import { events } from '../../components/assets/mocks/events'
import { ButtonComponent } from '../../components/ButtonComponent'
import { theme } from '../../theme'
import { EventDetailsComponent } from './components/EventDetailsComponent'
import { styles } from './styles'

const EventDetailsScreen = () => {
    const { colors } = useTheme<typeof theme>()
    const navigation = useNavigation()
    const [numEvent] = useState(1)
    const [isUserSubscribed, setIsSubscribed] = useState(false)
    const [showEditButton, setShowEditButton] = useState(false)

    const currentUserId = 1
    const eventOwnerID = events[numEvent].creatorId
    const isEventOwner = currentUserId === eventOwnerID

    useEffect(() => {
        if (isEventOwner) {
            setShowEditButton(!showEditButton)
        }
    }, [])

    const toggleSubscriptionState = () => {
        setIsSubscribed(!isUserSubscribed)
    }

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
            <ScrollView style={{ backgroundColor: colors.background }}>
                <View>
                    <Image
                        style={{
                            width: '100%',
                            height: Math.max(
                                Dimensions.get('window').height * 0.15,
                                200,
                            ),
                        }}
                        source={require('../../assets/imageEventDetails.png')}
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
                        <EventDetailsComponent {...events[numEvent]} />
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
                                    onPress={toggleSubscriptionState}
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
