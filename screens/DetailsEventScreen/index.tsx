import React, { useEffect, useState } from 'react';
import {
    View,
    Image,
    Keyboard,
    TouchableWithoutFeedback,
} from 'react-native';
import { IconButton } from 'react-native-paper';
import { theme } from '../../theme';
import { event } from './mocks';
import * as Clipboard from 'expo-clipboard';
import { useNavigation } from '@react-navigation/native';
import { ButtonComponent } from '../../components/ButtonComponent';
import { styles } from './styles';
import EventDetails from './EventDetails';
import imageEventsDetails from '../../assets/imageEventDetails.png';

const EventScreen = () => {
    const navigation = useNavigation();
    const [numEvent] = useState(1);
    const [isUserSubscribed, setIsSubscribed] = useState(false);
    const [showEditButton, setShowEditButton] = useState(false);

    const currentUserId = '918';
    const eventOwnerID = event[numEvent].EventOwnerID;
    const isEventOwner = currentUserId === eventOwnerID;

    useEffect(() => {
        if (isEventOwner) {
            setShowEditButton(true);
        }
    }, []);

    const toggleSubscriptionState = () => {
        setIsSubscribed(!isUserSubscribed);
    };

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
        bottomButtons,
        bottomIcon,
        circleStyle
    } = styles;

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <View style={header}>
                <View>
                    <Image
                        style={image}
                        source={imageEventsDetails}
                    />
                    <IconButton
                        icon={'keyboard-backspace'}
                        size={20}
                        iconColor={theme.colors.primary}
                        onPress={() => navigation.goBack()}
                        style={topLeftIcons}
                    />
                    <IconButton
                        icon="share-variant"
                        iconColor={theme.colors.primary}
                        size={20}
                        onPress={copyToClipboard}
                        style={topRightIcons}
                    />
                </View>
                <View style={styles.screen}>
                    <View style={{ paddingTop: 20 }}>
                        <EventDetails event={event[numEvent]} />
                    </View>
                    <View style={{ alignItems: 'center', paddingRight: 70 }}>
                        <View style={bottomButtons}>
                            <View style={circleStyle}>
                                <IconButton
                                    icon={'thumb-up'}
                                    size={20}
                                    iconColor={theme.colors.primary}
                                    style={bottomIcon}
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
            </View>
        </TouchableWithoutFeedback>
    );
};

export default EventScreen;
