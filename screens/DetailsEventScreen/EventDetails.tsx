import React from 'react'
import { View, Text } from 'react-native'
import { styles } from './styles'
import { IconButton } from 'react-native-paper'
import { theme } from '../../theme'

const eventsDateAndHourStyle = {
    flex: 1,
    fontSize: 14,
    fontFamily: 'sora-bold',
}

const EventDetails = ({ event }) => {
    return (
        <View>
            <View
                style={{
                    flexDirection: 'row',
                    paddingTop: 20,
                    justifyContent: 'space-between',
                }}
            >
                <View>
                    <Text
                        style={{
                            fontSize: 22,
                            fontFamily: 'sora-bold',
                        }}
                    >
                        {event.eventName}
                    </Text>
                    <Text
                        style={{
                            fontSize: 13,
                            color: '#00000066',
                            fontFamily: 'sora-bold',
                        }}
                    >
                        {event.eventPlace}
                    </Text>
                </View>
                <View
                    style={
                        event.freeOrNot === 1
                            ? styles.eventPriceWrapperFree
                            : styles.eventPriceWrapperPaid
                    }
                >
                    <Text
                        style={{
                            color: '#fff',
                            fontSize: 16,
                            fontFamily: 'sora-bold',
                        }}
                    >
                        {event.freeOrNot === 1 ? 'FREE' : '$'}
                    </Text>
                </View>
            </View>
            <Text
                style={{
                    fontFamily: 'sora-bold',
                    fontSize: 14,
                    paddingTop: 20,
                }}
            >
                {event.eventCommunity}
            </Text>
            <View
                style={{
                    flexDirection: 'row',
                    paddingTop: 5,
                    alignItems: 'center',
                }}
            >
                <Text style={{ color: '#00000066', fontSize: 13 }}>
                    Organizado por{' '}
                </Text>
                <Text
                    style={{
                        fontSize: 13,
                        color: '#000000B2',
                        fontFamily: 'sora-bold',
                    }}
                >
                    {event.eventOwner}
                </Text>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingTop: 30,
                }}
            >
                <IconButton
                    size={20}
                    icon="calendar"
                    style={{ backgroundColor: theme.colors.lightBlue }}
                    iconColor={theme.colors.primary}
                />
                <Text style={{ ...eventsDateAndHourStyle }}>
                    {event.eventDate}
                </Text>
                <IconButton
                    size={20}
                    icon="clock"
                    style={{ backgroundColor: theme.colors.lightBlue }}
                    iconColor={theme.colors.primary}
                />
                <Text style={{ ...eventsDateAndHourStyle }}>
                    {event.eventHour}
                </Text>
            </View>
            <View
                style={{
                    alignItems: 'center',
                    flexDirection: 'row',
                    paddingTop: 12,
                }}
            >
                <IconButton
                    size={20}
                    icon="map-marker"
                    style={{ backgroundColor: theme.colors.lightBlue }}
                    iconColor={theme.colors.primary}
                />
                <Text style={{ ...eventsDateAndHourStyle }}>
                    {event.eventLocale}
                </Text>
            </View>
            <Text
                style={{
                    flexDirection: 'row',
                    paddingTop: 16,
                    fontFamily: 'sora-regular',
                }}
            >
                {event.hashtags}
            </Text>
            <View
                style={{
                    maxHeight: 200,
                    paddingTop: 20,
                    minHeight: 200,
                }}
            >
                <Text
                    style={{
                        fontFamily: 'sora-bold',
                        fontSize: 14,
                    }}
                >
                    Descrição
                </Text>
                <Text
                    style={{
                        paddingTop: 10,
                        fontSize: 14,
                        fontFamily: 'sora-regular',
                    }}
                >
                    {event.eventDescription}
                </Text>
            </View>
        </View>
    )
}

export default EventDetails
