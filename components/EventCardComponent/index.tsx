import { useMemo } from 'react'
import { View } from 'react-native'
import { Avatar, Card, Text } from 'react-native-paper'
import { IEvent } from '../../shared/IEvent'

const LeftContent = (props) => <Avatar.Icon {...props} icon="folder" />

export function EventCardComponent({
    title,
    date,
    address,
    photoURL,
    price,
}: IEvent) {
    const value = useMemo(() => {
        if (!price) {
            return (
                <Text variant="bodyMedium" style={{ textAlign: 'center' }}>
                    Gratuito
                </Text>
            )
        }

        return (
            <Text variant="bodyMedium" style={{ textAlign: 'center' }}>
                Valor: {price}
            </Text>
        )
    }, [price])

    return (
        <Card
            style={{ flex: 1, backgroundColor: 'white', borderColor: '#ccc' }}
            mode="outlined"
        >
            <View style={{ flexDirection: 'row' }}>
                <Card.Cover
                    source={{ uri: photoURL }}
                    style={{
                        width: '45%',
                        height: '100%',
                        borderTopRightRadius: 0,
                        borderBottomRightRadius: 0,
                    }}
                />
                <View
                    style={{
                        flex: 1,
                        paddingVertical: 20,
                    }}
                >
                    <Card.Content style={{ gap: 10 }}>
                        <Text style={{ textAlign: 'center', fontSize: 14 }}>
                            {new Date(date).toLocaleDateString('pt-br')}
                        </Text>
                        <Text
                            style={{
                                textAlign: 'center',
                                fontFamily: 'sora-bold',
                                fontSize: 18,
                            }}
                            numberOfLines={1}
                        >
                            {title}
                        </Text>
                        <Text
                            style={{
                                textAlign: 'center',
                                fontFamily: 'sora-medium',
                                fontSize: 14,
                            }}
                        >
                            {address}
                        </Text>
                    </Card.Content>
                </View>
            </View>
        </Card>
    )
}
