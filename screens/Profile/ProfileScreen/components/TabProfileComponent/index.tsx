import { Entypo } from '@expo/vector-icons'
import { ReactNode } from 'react'
import { TouchableOpacity } from 'react-native'
import { Text, useTheme } from 'react-native-paper'
import { theme } from '../../../../../theme'

interface TabProfileComponentProps {
  icon: ReactNode
  label: string
  onPress: () => void
  hasRightContent?: boolean
}

export function TabProfileComponent({
  icon,
  label,
  onPress,
  hasRightContent = true,
}: TabProfileComponentProps) {
  const { colors } = useTheme<typeof theme>()

  return (
    <TouchableOpacity
      style={{
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
      }}
      onPress={onPress}
    >
      {icon}
      <Text
        style={{
          flex: 1,
          fontFamily: 'sora-semibold',
          fontSize: 13,
          color: colors.gray700,
          paddingHorizontal: 16,
        }}
      >
        {label}
      </Text>
      {hasRightContent && (
        <Entypo name="chevron-small-right" size={24} color={colors.gray600} />
      )}
    </TouchableOpacity>
  )
}
