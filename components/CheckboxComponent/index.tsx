import { Feather } from '@expo/vector-icons'
import { Text, View } from 'react-native'
import { Checkbox, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

interface CheckboxComponentProps {
  label: string
  labelStyle?: object
  onPress: () => void
  checked: boolean
  errorMessage?: string | null
}

export function CheckboxComponent({
  label,
  onPress,
  checked,
  labelStyle,
  errorMessage = null,
}: CheckboxComponentProps) {
  const { colors } = useTheme<typeof theme>()
  const invalid = !!errorMessage

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <Checkbox.Android
        status={checked ? 'checked' : 'unchecked'}
        onPress={onPress}
        uncheckedColor={colors.gray500}
      />
      <Text
        style={[
          {
            fontSize: 13,
            color: colors.gray600,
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
    </View>
  )
}
