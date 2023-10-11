import { useState } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { IconButton, useTheme } from 'react-native-paper'
import { IEvent } from '../../../../shared/IEvent'
import { theme } from '../../../../theme'
import { styles } from '../../styles'

const eventsDateAndHourStyle = {
    flex: 1,
    fontSize: 14,
    fontFamily: 'sora-bold',
}

export const EventDetailsComponent = (event: IEvent) => {
    const { colors } = useTheme<typeof theme>()
    const [isExpanded, setIsExpanded] = useState(false)

    const toggleDescription = () => {
        setIsExpanded(!isExpanded)
    }

    return (
        <View style={{ flex: 1 }}>
            <View
                style={{
                    flexDirection: 'row',
                    paddingTop: 20,
                    justifyContent: 'space-between',
                }}
            >
                <View style={{ flex: 1 }}>
                    <Text
                        style={{
                            fontSize: 22,
                            fontFamily: 'sora-bold',
                        }}
                    >
                        {event.title}
                    </Text>
                    <Text
                        style={{
                            fontSize: 13,
                            color: '#00000066',
                            fontFamily: 'sora-bold',
                        }}
                    >
                        {event.spot}
                    </Text>
                </View>
                <View
                    style={
                        !event.price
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
                        {!event.price ? 'FREE' : '$'}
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
                {/* {event.community} */}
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
                    {event.participants?.[0]}
                </Text>
            </View>
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingTop: 20,
                }}
            >
                <IconButton
                    size={20}
                    icon="calendar"
                    style={{ backgroundColor: colors.lightBlue }}
                    iconColor={theme.colors.primary}
                />
                <Text style={{ ...eventsDateAndHourStyle }}>
                    {new Date(event.date).toLocaleDateString('pt-br')}
                </Text>
                <IconButton
                    size={20}
                    icon="clock"
                    style={{ backgroundColor: colors.lightBlue }}
                    iconColor={theme.colors.primary}
                />
                <Text style={{ ...eventsDateAndHourStyle }}>
                    {new Date(event.date).toLocaleTimeString('pt-br', {
                        hour: '2-digit',
                        minute: '2-digit',
                    })}
                </Text>
            </View>
            <View
                style={{
                    alignItems: 'center',
                    flexDirection: 'row',
                }}
            >
                <IconButton
                    size={20}
                    icon="map-marker"
                    style={{ backgroundColor: colors.lightBlue }}
                    iconColor={theme.colors.primary}
                />
                <Text style={{ ...eventsDateAndHourStyle }}>
                    {event.address}
                </Text>
            </View>
            {event.price ? (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <IconButton
                        size={20}
                        icon="currency-usd"
                        style={{ backgroundColor: colors.lightBlue }}
                        iconColor={theme.colors.primary}
                    />
                    <Text style={{ ...eventsDateAndHourStyle }}>
                        {event.price.toLocaleString('pt-br', {
                            style: 'currency',
                            currency: 'BRL',
                        })}
                    </Text>
                </View>
            ) : null}
            <Text
                style={{
                    flexDirection: 'row',
                    paddingTop: 16,
                    fontFamily: 'sora-regular',
                }}
            >
                {event.tags}
            </Text>
            <View>
                <ScrollView
                    style={{
                        maxHeight: isExpanded ? 'auto' : 200,
                        paddingTop: 5,
                    }}
                >
                    <Text style={{ fontFamily: 'sora-bold', fontSize: 14 }}>
                        Descrição
                    </Text>
                    <Text
                        style={{
                            paddingTop: 5,
                            fontSize: 14,
                        }}
                    >
                        {isExpanded
                            ? event.description
                            : event.description?.slice(0, 255)}
                    </Text>
                </ScrollView>
                {event.description?.length > 255 && (
                    <TouchableOpacity onPress={toggleDescription}>
                        <Text style={{ color: theme.colors.primary }}>
                            {isExpanded ? 'Ver menos' : 'Ver mais'}
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    )
}
