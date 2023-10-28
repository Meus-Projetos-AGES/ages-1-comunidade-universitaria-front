import { useMemo } from 'react'
import { View } from 'react-native'
import { Card, Text, useTheme } from 'react-native-paper'
import { IEvent } from '../../shared/IEvent'
import { theme } from '../../theme'

interface EventCardComponentProps extends IEvent {
  onPress: () => void
  firstEventOfMonth: boolean
}

export function EventCardComponent({
  title,
  date,
  spot,
  photoURL,
  price,
  firstEventOfMonth,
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
              fontSize: 12,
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
    <>
      {firstEventOfMonth && (
        <Text
          style={{
            fontFamily: 'sora-bold',
            fontSize: 18,
            color: colors.primary,
            paddingVertical: 5,
          }}
        >
          {new Date(date)
            .toLocaleDateString('pt-br', {
              month: 'long',
            })
            .toUpperCase()}
        </Text>
      )}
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
          >
            <Text style={{ fontSize: 14 }}>
              {new Date(date).toLocaleDateString('pt-br')}
            </Text>
            <Text
              style={{
                fontFamily: 'sora-bold',
                fontSize: 18,
                textAlign: 'center',
              }}
              numberOfLines={2}
            >
              <Text style={{ fontSize: 14 }}>
                {new Date(date).toLocaleDateString('pt-br')}
              </Text>
              <Text
                style={{
                  fontFamily: 'sora-bold',
                  fontSize: 18,
                  textAlign: 'center',
                }}
                numberOfLines={2}
              >
                {title}
              </Text>
              <Text style={{ fontFamily: 'sora-medium', fontSize: 14 }}>
                {spot}
              </Text>
            </Card.Content>
          </View>
        </View>
      </Card>
    </>
  )
}
