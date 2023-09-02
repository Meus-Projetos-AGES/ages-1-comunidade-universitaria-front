import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    Keyboard,
    TouchableWithoutFeedback,
    ScrollView
} from 'react-native';
import { styles } from './styles';
import { useNavigation } from '@react-navigation/native';
import { ButtonComponent } from '../../components/ButtonComponent';
import { Avatar } from 'react-native-paper';
import { theme } from '../../theme';

const EventScreen = () => {
    const navigation = useNavigation();

    const dismissKeyboard = () => {
        Keyboard.dismiss();
    };

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <ScrollView>
                <Image
                    style={styles.image}
                    source={require('../../assets/imageEventDetails.png')}
                />
                <View style={styles.screen}>
                    <View style={styles.container}>
                        <View>
                            <Text style={styles.eventName}>Sinuca no 15</Text>
                            <Text style={styles.eventPlace}>
                                1º andar do predio 15
                            </Text>
                        </View>
                        <View style={styles.eventPriceWrapper}>
                            <Text style={styles.eventPrice}>$</Text>
                        </View>
                    </View>
                    <Text style={styles.eventCommunity}>PUCRS</Text>
                    <Text style={styles.eventOwner}>
                        Organizado por Michael Phelps
                    </Text>
                    <View style={styles.eventDateWrapper}>
                        <Avatar.Icon
                            size={30}
                            icon="calendar"
                            style={styles.icons}
                            color={theme.colors.primary}
                        />
                        <Text style={styles.eventDate}>16 DEZ</Text>
                        <Avatar.Icon
                            size={30}
                            icon="clock"
                            style={styles.icons}
                            color={theme.colors.primary}
                        />
                        <Text style={styles.eventHour}>20:00</Text>
                    </View>
                    <View style={styles.eventLocaleWrapper}>
                        <Avatar.Icon
                            size={30}
                            icon="map-marker"
                            style={styles.icons}
                            color={theme.colors.primary}
                        />
                        <Text style={styles.eventLocale}>
                            PUCRS - Av. Ipiranga, 6681. Prédio 15
                        </Text>
                    </View>
                    <Text style={styles.hashtags}>
                        #sinuca #esporte #campeonato #pucrs
                    </Text>

                    <View style={styles.eventDescriptionWrapper}>
                        <Text style={styles.eventDescriptionTitle}>
                            Descrição
                        </Text>
                        <Text style={styles.eventDescription}>
                            Jogue uma sinuca no 15 campeonato na famosa mesa
                            azul {'\n'}Jogue uma sinuca no 15 campeonato na
                            famosa mesa azul {'\n'}Jogue uma sinuca no 15
                            campeonato na famosa mesa azul {'\n'}Jogue uma
                            sinuca no 15 campeonato na famosa
                        </Text>
                    </View>
                    <TouchableOpacity>
                        <View style={styles.buttonsStyle}>
                            <Avatar.Icon
                                size={64}
                                icon="thumb-up"
                                style={styles.icons}
                                color={theme.colors.primary}
                            />
                            <ButtonComponent
                                content="Inscrever-se"
                                onPress={() => navigation.navigate('Groups')}
                                mode="contained"
                            />
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </TouchableWithoutFeedback>
    );
};

export default EventScreen;
