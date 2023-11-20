import { Card, Text } from 'react-native-paper'

import { EventHomeComponent } from '../EventHomeComponent'

import { View } from 'react-native'

import { IEventHome } from '../../shared/IEvent'

import { useEffect } from 'react'

interface ComponentsHomeProps {
  titleText: string

  emojiText: string

  content: IEventHome[]
}

export function ComponentsHome({
  titleText,

  emojiText,

  content,
}: ComponentsHomeProps) {
  useEffect(() => {}, [])

  const onPress = () => {
    /* sua função onPress aqui */
  }

  return (
    <Card
      style={{
        borderRadius: 10.374,

        backgroundColor: '#FFFFFF',

        alignItems: 'stretch',

        padding: 30,

        width: '100%',

        shadowOpacity: 0,
      }}
    >
      <Text
        style={{
          color: '#15202B',

          fontFamily: 'sora-bold',

          fontSize: 50,

          letterSpacing: -1,
        }}
      >
        {titleText}
      </Text>

      <Text
        style={{
          fontSize: 48,

          letterSpacing: -1,

          paddingBottom: 20,
        }}
      >
        {emojiText}
      </Text>

      <View
        style={{
          gap: 20,
        }}
      >
        {content.map((event: IEventHome) => (
          <EventHomeComponent
            key={event.eventId}
            title={event.title}
            date={event.date}
            photoURL={event.photoURL}
            tags={event.tags}
            onPress={onPress}
            eventId={1}
          />
        ))}
      </View>
    </Card>
  )
}
