import { useMemo } from 'react'
import { View } from 'react-native'
import { Card, Text, useTheme } from 'react-native-paper'
import { IEvent } from '../../shared/IEvent'
import { theme } from '../../theme'

interface EventCardComponentProps extends IEvent {
    onPress: () => void
}

export function EventCardComponent({
    title,
    date,
    spot,
    photoURL,
    price,
    onPress,
}: EventCardComponentProps) {
    const { colors } = useTheme<typeof theme>()
    const tag = useMemo(() => {
        if (!price) {
            return (
                <View
                    style={{
                        backgroundColor: colors.primary,
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        padding: 6,
                        borderBottomLeftRadius: 10,
                    }}
                >
                    <Text
                        style={{
                            fontFamily: 'sora-bold',
                            fontSize: 14,
                            color: 'white',
                        }}
                    >
                        Grátis
                    </Text>
                </View>
            )
        }

        return null
    }, [colors.primary, price])

    return (
        <Card
            style={{
                flex: 1,
                height: 150,
                backgroundColor: 'transparent',
                borderColor: '#ccc',
                overflow: 'hidden',
            }}
            mode="outlined"
            onPress={onPress}
        >
            {tag}
            <View style={{ flexDirection: 'row' }}>
                <Card.Cover
                    source={{ uri: photoURL }}
                    style={{
                        flex: 1,
                        height: '100%',
                        borderTopRightRadius: 0,
                        borderBottomRightRadius: 0,
                    }}
                />
                <View style={{ flex: 1, height: '100%', paddingVertical: 20 }}>
                    <Card.Content
                        style={{
                            height: '100%',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 10,
                        }}
                    >
                        <Text style={{ fontSize: 14 }}>
                            {new Date(date).toLocaleDateString('pt-br')}
                        </Text>
                        <Text
                            style={{ fontFamily: 'sora-bold', fontSize: 18 }}
                            numberOfLines={1}
                        >
                            {title}
                        </Text>
                        <Text
                            style={{ fontFamily: 'sora-medium', fontSize: 14 }}
                        >
                            {spot}
                        </Text>
                    </Card.Content>
                </View>
            </View>
        </Card>
    )
}
