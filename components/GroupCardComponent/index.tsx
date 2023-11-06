import { View } from 'react-native'
import { Card, Text, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

interface GroupCardComponentProps {
  onPress: () => void
  groupName: string
  groupPhotoUrl: string
  participants?: number
}

export function GroupCardComponent({
  onPress,
  groupName,
  groupPhotoUrl,
  participants,
}: GroupCardComponentProps) {
  const { colors } = useTheme<typeof theme>()
  return (
    <View
      style={{
        flex: 1,
        paddingBottom: 10,
      }}
    >
      <Card mode="elevated" onPress={onPress} style={{ marginHorizontal: 6 }}>
        <Card.Cover
          source={{ uri: groupPhotoUrl }}
          style={{
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          }}
        />
        <Card.Content>
          <Text variant="titleMedium" style={{ color: colors.gray700 }}>
            {groupName}
          </Text>
          <Text variant="bodySmall" style={{ color: colors.gray500 }}>
            {participants} Participantes
          </Text>
        </Card.Content>
      </Card>
    </View>
  )
}
