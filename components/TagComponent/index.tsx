import { Platform, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { Button, Text, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

export interface TagComponentProps {
  content: string
  onPress: () => void
  mode?: 'text' | 'contained' | 'outlined' | 'elevated' | 'contained-tonal'
  isSelected: boolean
  customTagStyles?: StyleProp<ViewStyle>
  customTagTextStyles?: StyleProp<TextStyle>
}

export function TagComponent({
  content,
  onPress,
  mode = 'contained',
  isSelected = false,
  customTagStyles,
  customTagTextStyles,
}: TagComponentProps) {
  const { colors } = useTheme<typeof theme>()

  return (
    <Button
      style={[
        {
          backgroundColor: isSelected ? colors.primary : 'white',
          borderWidth: Platform.OS === 'ios' ? 0 : 0.5,
          borderColor: isSelected ? colors.primary : colors.gray300,
          shadowColor:
            Platform.OS === 'android' && isSelected ? 'auto' : colors.gray600,
          shadowRadius: Platform.OS === 'ios' ? 2 : 0,
          shadowOpacity: Platform.OS === 'ios' ? 0.35 : 0,
        },
        customTagStyles,
      ]}
      mode={mode}
      onPress={onPress}
    >
      <Text
        style={[
          {
            fontSize: 14,
            fontFamily: 'sora-semibold',
            color: isSelected ? 'white' : colors.gray500,
          },
          customTagTextStyles,
        ]}
      >
        {content}
      </Text>
    </Button>
  )
}
