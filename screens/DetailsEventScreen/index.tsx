import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    Keyboard,
    TouchableWithoutFeedback,
    ScrollView,
    Linking
} from 'react-native';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { ButtonComponent } from '../../components/ButtonComponent';
import { IconButton } from 'react-native-paper';
import { theme } from '../../theme';
import { useState } from 'react';
import { screen } from './mocks';

export function isEventFree(screen, numScreen) {
    if (screen[numScreen].freeOrNot === 0) {
        return 'FREE';
    } else {
        return '$';
    }
}

const EventScreen = () => {
    const navigation = useNavigation();
    const [numScreen, setnumScreen] = useState(0);
    const [buttonText, setButtonText] = useState('Inscrever-se');
    const [isSubscribed, setIsSubscribed] = useState(false);

    function advanceScreen() {
        if (numScreen < screen.length - 1) {
            setnumScreen(numScreen + 1);
        }
    }

    function backScreen() {
        if (numScreen === 0) {
            navigation.navigate('Home');
        } else {
            setnumScreen(numScreen - 1);
        }
    }

    function handleButtonClick() {
        if (isSubscribed) {
            setIsSubscribed(false);
            setButtonText('Inscrever-se');
        } else {
            setIsSubscribed(true);
            setButtonText('Inscrito');
        }
    }

    function openLink() {
        const url =
            'https://cdn.w600.comps.canstockphoto.com.br/dedo-meio-desenho_csp98957647.jpg';
        Linking.openURL(url).catch((err) =>
            console.error('An error occurred', err)
        );
    }

    const dismissKeyboard = () => {
        Keyboard.dismiss();
    };

    const {
        header,
        image,
        goBackIcon,
        shareIcon,
        container,
        eventName,
        eventPlace,
        eventPriceWrapper,
        eventPrice,
        eventCommunity,
        eventOwnerWrapper,
        eventOwner,
        eventWrapper,
        icons,
        eventDate,
        eventHour,
        eventLocaleWrapper,
        eventLocale,
        hashtags,
        eventDescriptionWrapper,
        eventDescriptionTitle,
        eventDescription,
        buttonsStyle,
        bottomIcon,
    } = styles;

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView>
                <View style={header}>
                    <Image
                        style={image}
                        source={require('../../assets/imageEventDetails.png')}
                    />
                    <IconButton
                        icon="keyboard-backspace"
                        size={20}
                        iconColor={theme.colors.primary}
                        onPress={backScreen}
                        style={goBackIcon}
                    />
                    <IconButton
                        icon="share-variant"
                        size={20}
                        iconColor={theme.colors.primary}
                        onPress={openLink}
                        style={shareIcon}
                    />
                </View>
                <View style={styles.screen}>
                    <View>
                        <View style={container}>
                            <View>
                                <Text style={eventName}>
                                    {screen[numScreen].eventName}
                                </Text>
                                <Text style={eventPlace}>
                                    {screen[numScreen].eventPlace}
                                </Text>
                            </View>
                            <View style={eventPriceWrapper}>
                                <Text style={eventPrice}>
                                    {isEventFree(screen, numScreen)} 
                                </Text>
                            </View>
                        </View>
                        <Text style={eventCommunity}>
                            {screen[numScreen].eventCommunity}
                        </Text>
                        <View style={eventOwnerWrapper}>
                            <Text style={{ color: '#00000066', fontSize: 13 }}>
                                Organizado por{' '}
                            </Text>
                            <Text style={eventOwner}>
                                {screen[numScreen].eventOwner}
                            </Text>
                        </View>
                        <View style={eventWrapper}>
                            <IconButton
                                size={20}
                                icon="calendar"
                                style={icons}
                                iconColor={theme.colors.primary}
                            />
                            <Text style={eventDate}>
                                {screen[numScreen].eventDate}
                            </Text>
                            <IconButton
                                size={20}
                                icon="clock"
                                style={icons}
                                iconColor={theme.colors.primary}
                            />
                            <Text style={eventHour}>
                                {screen[numScreen].eventHour}
                            </Text>
                        </View>
                        <View style={eventLocaleWrapper}>
                            <IconButton
                                size={20}
                                icon="map-marker"
                                style={icons}
                                iconColor={theme.colors.primary}
                            />
                            <Text style={eventLocale}>
                                {screen[numScreen].eventLocale}
                            </Text>
                        </View>
                        <Text style={hashtags}>
                            {screen[numScreen].hashtags}
                        </Text>

                        <View style={eventDescriptionWrapper}>
                            <Text style={eventDescriptionTitle}>
                                Descrição
                            </Text>
                            <Text style={eventDescription}>
                                {screen[numScreen].eventDescription}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity>
                        <View style={{alignItems: 'center', paddingRight: 75}}>
                            <View style={buttonsStyle}>
                                {numScreen === 3 ? (
                                    <ButtonComponent
                                        content={'Cancelar'}
                                        onPress={() => backScreen()}
                                        mode="outlined"
                                    />
                                ) : (
                                    <IconButton
                                        icon={
                                            numScreen === 2 ? 'pencil' : 'thumb-up'
                                        }
                                        size={32}
                                        iconColor={theme.colors.primary}
                                        style={bottomIcon}
                                    />
                                )}
                                <ButtonComponent
                                    content={buttonText}
                                    onPress={() => handleButtonClick()}
                                    mode={'contained'}
                                />
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </TouchableWithoutFeedback>
    );
};

export default EventScreen;
