import React, { useEffect, useState } from 'react'
import {
    View,
    Image,
    Keyboard,
    TouchableWithoutFeedback,
    Dimensions,
    ScrollView,
} from 'react-native'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'
import { events } from './mocks'
import * as Clipboard from 'expo-clipboard'
import { useNavigation } from '@react-navigation/native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { styles } from './styles'
import EventDetails from './components/EventDetailsComponent'

const EventScreen = () => {
    const navigation = useNavigation()
    const [numEvent] = useState(1)
    const [isUserSubscribed, setIsSubscribed] = useState(false)
    const [, setShowEditButton] = useState(false)

    const currentUserId = '918'
    const eventOwnerID = events[numEvent].EventOwnerID
    const isEventOwner = currentUserId === eventOwnerID

    const commonIconStyle = {
        backgroundColor: theme.colors.secondary,
        color: theme.colors.primary,
    }

    useEffect(() => {
        if (isEventOwner) {
            setShowEditButton(true)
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
            <ScrollView style={{ backgroundColor: theme.colors.background }}>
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
                        icon={'keyboard-backspace'}
                        size={20}
                        iconColor={theme.colors.primary}
                        onPress={() => navigation.goBack()}
                        style={{
                            left: '7%',
                            position: 'absolute',
                            top: '30%',
                            ...commonIconStyle,
                        }}
                    />
                    <IconButton
                        icon="share-variant"
                        iconColor={theme.colors.primary}
                        size={20}
                        onPress={() => {
                            void copyToClipboard()
                        }}
                        style={{
                            right: '7%',
                            position: 'absolute',
                            top: '30%',
                            ...commonIconStyle,
                        }}
                    />
                </View>
                <View
                    style={{
                        backgroundColor: theme.colors.background,
                        paddingHorizontal: 30,
                    }}
                >
                    <View style={{ paddingTop: 20 }}>
                        <EventDetails event={events[numEvent]} />
                    </View>
                    <View style={{ paddingRight: 70 }}>
                        <View style={styles.informationButtonsWrapper}>
                            <View style={styles.circleStyle}>
                                <IconButton
                                    icon={'thumb-up'}
                                    size={20}
                                    iconColor={theme.colors.primary}
                                    style={{
                                        backgroundColor: theme.colors.lightBlue,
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

export default EventScreen
