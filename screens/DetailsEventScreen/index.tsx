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
import { Platform } from 'react-native';
import { screen } from './utils'

const EventScreen = () => {
    const navigation = useNavigation();
    const [numScreen, setnumScreen] = useState(0);

    function advanceScreen() {
        if (numScreen < screen.length - 1) {
            setnumScreen(numScreen + 1);
        }
    }

    function backScreen() {
        if (numScreen == 0) {
            navigation.navigate('Home');
        }
        setnumScreen(numScreen - 1);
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

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView>
                <View style={styles.header}>
                    <Image
                        style={styles.image}
                        source={require('../../assets/imageEventDetails.png')}
                    />
                    <IconButton
                        icon="keyboard-backspace"
                        size={20}
                        iconColor={theme.colors.primary}
                        onPress={backScreen}
                        style={styles.goBackIcon}
                    />
                    <IconButton
                        icon="share-variant"
                        size={20}
                        iconColor={theme.colors.primary}
                        onPress={openLink}
                        style={styles.shareIcon}
                    />
                </View>
                <View style={styles.screen}>
                    <View>
                        <View style={styles.container}>
                            <View>
                                <Text style={styles.eventName}>
                                    {screen[numScreen].eventName}
                                </Text>
                                <Text style={styles.eventPlace}>
                                    {screen[numScreen].eventPlace}
                                </Text>
                            </View>
                            <View style={styles.eventPriceWrapper}>
                                <Text style={styles.eventPrice}>
                                        {screen[numScreen].freeOrNot}
                                </Text>
                            </View>
                        </View>
                        <Text style={styles.eventCommunity}>
                            {screen[numScreen].eventCommunity}
                        </Text>
                        <View style={styles.eventOwnerWrapper}>
                            <Text style={{ color: '#00000066', fontSize: 13 }}>
                                Organizado por{' '}
                            </Text>
                            <Text style={styles.eventOwner}>
                                {screen[numScreen].eventOwner}
                            </Text>
                        </View>
                        <View style={styles.eventWrapper}>
                            <IconButton
                                size={20}
                                icon="calendar"
                                style={styles.icons}
                                iconColor={theme.colors.primary}
                            />
                            <Text style={styles.eventDate}>
                                {screen[numScreen].eventDate}
                            </Text>
                            <IconButton
                                size={20}
                                icon="clock"
                                style={styles.icons}
                                iconColor={theme.colors.primary}
                            />
                            <Text style={styles.eventHour}>
                                {screen[numScreen].eventHour}
                            </Text>
                        </View>
                        <View style={styles.eventLocaleWrapper}>
                            <IconButton
                                size={20}
                                icon="map-marker"
                                style={styles.icons}
                                iconColor={theme.colors.primary}
                            />
                            <Text style={styles.eventLocale}>
                                {screen[numScreen].eventLocale}
                            </Text>
                        </View>
                        <Text style={styles.hashtags}>
                            {screen[numScreen].hashtags}
                        </Text>

                        <View style={styles.eventDescriptionWrapper}>
                            <Text style={styles.eventDescriptionTitle}>
                                Descrição
                            </Text>
                            <Text style={styles.eventDescription}>
                                {screen[numScreen].eventDescription}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity>
                        <View style={{alignItems: 'center', paddingRight: 75}}>
                            <View style={styles.buttonsStyle}>
                                {numScreen === 3 ? (
                                    <ButtonComponent
                                        content={'Cancelar'}
                                        onPress={() => backScreen()}
                                        mode="outlined"
                                    />
                                ) : (
                                    <IconButton
                                        icon={
                                            numScreen == 2 ? 'pencil' : 'thumb-up'
                                        }
                                        size={32}
                                        iconColor={theme.colors.primary}
                                        style={styles.bottomIcon}
                                    />
                                )}
                                <ButtonComponent
                                    content={screen[numScreen].buttonContent}
                                    onPress={() => advanceScreen()}
                                    mode={numScreen == 2 ? 'outlined' : 'contained'}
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
