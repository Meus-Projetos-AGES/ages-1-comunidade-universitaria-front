// EventDetails.js
import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import { IconButton } from 'react-native-paper';
import { theme } from '../../theme';

const EventDetails = ({ event }) => {
    return (
        <View>
            <View style={styles.container}>
                <View>
                    <Text style={styles.eventName}>{event.eventName}</Text>
                    <Text style={styles.eventPlace}>{event.eventPlace}</Text>
                </View>
            <View style={styles.eventPriceWrapper}>
                    <Text style={styles.eventPrice}>
                        {event.freeOrNot === 1 ? 'FREE' : '$'}
                    </Text>
                </View>
            </View>
            <Text style={styles.eventCommunity}>
                {event.eventCommunity}
            </Text>
            <View style={styles.eventOwnerWrapper}>
                <Text style={{ color: '#00000066', fontSize: 13 }}>
                    Organizado por{' '}
                </Text>
                <Text style={styles.eventOwner}>
                    {event.eventOwner}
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
                    {event.eventDate}
                </Text>
                <IconButton
                    size={20}
                    icon="clock"
                    style={styles.icons}
                    iconColor={theme.colors.primary}
                />
                <Text style={styles.eventHour}>
                    {event.eventHour}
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
                    {event.eventLocale}
                </Text>
            </View>
            <Text style={styles.hashtags}>
                {event.hashtags}
            </Text>
            <View style={styles.eventDescriptionWrapper}>
                <Text style={styles.eventDescriptionTitle}>
                    Descrição
                </Text>
                <Text style={styles.eventDescription}>
                    {event.eventDescription}
                </Text>
            </View>
        </View>
    );
};

export default EventDetails;
