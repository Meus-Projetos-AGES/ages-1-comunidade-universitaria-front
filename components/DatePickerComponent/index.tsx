import {
  default as DateTimePicker,
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker'
import { Platform, Pressable } from 'react-native'
import { Button, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

interface DatePickerProps {
  value: Date | string
  onChange: (event: DateTimePickerEvent, date?: Date | undefined) => void
  mode: 'date' | 'time'
  placeholder?: string
  show: boolean
  onPress?: () => void
}

export function DatePickerComponent({
  value,
  onChange,
  mode,
  placeholder,
  show,
  onPress,
}: DatePickerProps) {
  const { colors } = useTheme<typeof theme>()

  return Platform.OS === 'android' ? (
    <Pressable style={{ flex: 1 }} onPress={onPress}>
      {show ? (
        <DateTimePicker
          value={value as Date}
          mode={mode}
          is24Hour
          onChange={onChange}
          minimumDate={new Date()}
        />
      ) : null}
      <Button
        style={{
          flex: 1,
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingHorizontal: 6,
          borderRadius: 12,
          borderWidth: 1,
          paddingVertical: 12,
          borderColor: '#BBB',
        }}
        labelStyle={{
          color: colors.gray500,
          fontSize: 14,
          fontFamily: 'sora-regular',
        }}
      >
        {placeholder}
      </Button>
    </Pressable>
  ) : (
    <DateTimePicker
      value={value as Date}
      mode={mode}
      is24Hour
      onChange={onChange}
      minimumDate={new Date()}
      locale="pt-BR"
    />
  )
}
