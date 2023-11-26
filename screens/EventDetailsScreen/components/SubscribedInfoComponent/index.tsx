import { theme } from '../../../../theme'
import { useTheme, IconButton } from 'react-native-paper'
import { Text, View } from 'react-native'

interface SubscribedInfoComponentProps {
  content: string
  icon_name: string
}

export function SubscribedInfoComponent({
  content,
  icon_name,
}: SubscribedInfoComponentProps) {
  const { colors } = useTheme<typeof theme>()

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        alignContent: 'flex-start',
      }}
    >
      <Text
        style={{ fontFamily: 'sora-bold', fontSize: 18, color: colors.primary }}
      >
        {content}
      </Text>
      <IconButton
        size={25}
        icon={icon_name}
        style={{ margin: -3 }}
        iconColor={colors.primary}
      />
    </View>
  )
}
