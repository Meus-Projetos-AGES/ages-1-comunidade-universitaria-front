import { Platform, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { Button, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

export interface TagComponentProps {
  content: string
  onPress?: () => void
  isSelected: boolean
  customTagStyles?: StyleProp<ViewStyle>
  labelStyles?: StyleProp<TextStyle>
}

export function TagComponent({
  content,
  onPress,
  isSelected = false,
  customTagStyles,
  labelStyles,
}: TagComponentProps) {
  const { colors } = useTheme<typeof theme>()

  return (
    <Button
      style={[
        {
          borderWidth: Platform.OS === 'ios' ? 0 : !isSelected ? 0.1 : 0,
          borderColor: isSelected ? colors.primary : colors.gray600,
          shadowColor:
            Platform.OS === 'android' && isSelected
              ? 'transparent'
              : colors.gray600,
          shadowOffset: Platform.OS === 'ios' ? { width: 0, height: 0 } : null,
          shadowOpacity: Platform.OS === 'ios' ? 0.35 : 0,
          backgroundColor: isSelected ? colors.primary : 'white',
        },
        customTagStyles,
      ]}
      mode={isSelected ? 'contained' : 'outlined'}
      onPress={onPress}
      labelStyle={[
        {
          fontFamily: 'sora-semibold',
          fontSize: 14,
          color: isSelected ? 'white' : '#808080',
        },
        labelStyles,
      ]}
    >
      {content}
    </Button>
  )
}
