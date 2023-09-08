import React, { useEffect, useState } from 'react';
import {
    View,
    Image,
    TouchableOpacity,
    Keyboard,
    TouchableWithoutFeedback,
    ScrollView
} from 'react-native';
import { IconButton } from 'react-native-paper';
import { theme } from '../../theme';
import { event } from './mocks';
import * as Clipboard from 'expo-clipboard';
import { useNavigation } from '@react-navigation/native';
import { ButtonComponent } from '../../components/ButtonComponent';
import { styles } from './styles';
import EventDetails from './EventDetails';

const EventScreen = () => {
    const navigation = useNavigation();
    const [numEvent] = useState(0);
    const [isUserSubscribed, setIsSubscribed] = useState(false);
    const [isImageBrightened, setIsImageBrightened] = useState(false);
    const [showEditButton, setShowEditButton] = useState(false);
    const [isEditEnabled, setIsEditEnabled] = useState(false);
    const [isEditing, setIsEditing] = useState(false);



    const currentUserId = '918';
    const eventOwnerId = event[numEvent].EventOwnerID;
    const isEventOwner = currentUserId === eventOwnerId;

    useEffect(() => {
        if (isEventOwner) {
            setShowEditButton(true);
        }
    }, []);

    const toggleSubscriptionState = () => {
        setIsSubscribed(!isUserSubscribed);
    };

    const handleEditEvent = () => {
        setIsImageBrightened(true);
        setShowEditButton(true);
        setIsEditEnabled(true);
        setIsEditing(!isEditing);
    };

    const handleCancel = () => {
        setIsImageBrightened(false);
        setShowEditButton(false);
        setIsEditEnabled(false);
        setIsEditing(!isEditing);
    }

    const editEventScreen = () => {
        navigation.navigate('Home');
    };

    const copyToClipboard = () => {
        const url = 'https://www.google.com/';
        Clipboard.setStringAsync(url);
    };

    const dismissKeyboard = () => {
        Keyboard.dismiss();
    };

    const {
        header,
        image,
        topLeftIcons,
        topRightIcons,
        buttonsStyle,
        bottomIcon
    } = styles;

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView>
                <View style={header}>
                    <Image
                        style={
                            isImageBrightened
                                ? { ...image, opacity: 0.5 }
                                : image
                        }
                        source={require('../../assets/imageEventDetails.png')}
                    />
                    <IconButton
                        icon={'keyboard-backspace'}
                        size={20}
                        iconColor={theme.colors.primary}
                        onPress={() => navigation.goBack()}
                        style={topLeftIcons}
                    />
                    {!showEditButton ? (
                        <IconButton
                            icon="share-variant"
                            iconColor={theme.colors.primary}
                            size={20}
                            onPress={copyToClipboard}
                            style={topRightIcons}
                        />
                    ) : (
                        <IconButton
                            icon="pencil"
                            size={20}
                            iconColor={theme.colors.primary}
                            onPress={editEventScreen}
                            style={topRightIcons}
                            disabled={!isEditEnabled}
                        />
                    )}
                </View>
                <View style={styles.screen}>
                    <View style={styles.container}>
                        <EventDetails event={event[numEvent]} />
                    </View>
                    <TouchableOpacity>
                        <View
                            style={{ alignItems: 'center', paddingRight: 75 }}
                        >
                            <View style={buttonsStyle}>
                                {isEventOwner ? (
                                    <IconButton
                                        icon='cancel'
                                        size={32}
                                        style={bottomIcon}
                                        onPress={handleCancel}
                                        mode="contained"
                                    />
                                ) : (
                                    <IconButton
                                        icon={'thumb-up'}
                                        size={32}
                                        iconColor={theme.colors.primary}
                                        style={bottomIcon}
                                    />
                                )}
                                {isEventOwner ? (
                                    <ButtonComponent
                                        content="Editar Informações"
                                        onPress={handleEditEvent}
                                        mode="contained"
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
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </TouchableWithoutFeedback>
    );
};

export default EventScreen;
