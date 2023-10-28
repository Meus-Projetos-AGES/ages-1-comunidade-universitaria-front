import { Feather } from '@expo/vector-icons'
import {
  Platform,
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native'
import { Checkbox, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

interface CheckBoxComponentProps {
  label: string
  labelStyle?: object
  onPress: () => void
  checked: boolean
  customCheckBoxStyles?: StyleProp<ViewStyle>
  errorMessage?: string | null
}

export function CheckboxComponent({
  label,
  onPress,
  checked,
  labelStyle,
  customCheckBoxStyles,
  errorMessage = null,
}: CheckBoxComponentProps) {
  const { colors } = useTheme<typeof theme>()
  const invalid = !!errorMessage
  return (
    <TouchableOpacity
      style={[
        { flexDirection: 'row', alignItems: 'center' },
        customCheckBoxStyles,
      ]}
      onPress={onPress}
    >
      {Platform.OS === 'android' ? (
        <Checkbox.Android
          status={checked ? 'checked' : 'unchecked'}
          onPress={onPress}
        />
      ) : (
        <Checkbox.IOS
          status={checked ? 'checked' : 'unchecked'}
          onPress={onPress}
        />
      )}
      <Text
        style={[
          {
            fontSize: 14,
            color: colors.gray600,
            marginLeft: 0,
            fontFamily: 'sora-regular',
          },
          labelStyle,
        ]}
      >
        {label}
      </Text>
      {invalid ? (
        <View style={{ flexDirection: 'row', gap: 4 }}>
          <Feather name="alert-circle" size={14} color={colors.error} />
          <Text
            style={{
              color: colors.error,
              fontSize: 12,
            }}
          >
            {errorMessage}
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  )
}
