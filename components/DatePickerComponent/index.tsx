import {
  default as DateTimePicker,
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker'
import { Platform, View } from 'react-native'
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import { Button, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

interface DatePickerProps {
  value: Date | string
  onChangeDate: (event: DateTimePickerEvent, date?: Date | undefined) => void
  mode: 'date' | 'time'
  placeholder?: string
  show: boolean
}

export function DatePickerComponent({
  value,
  onChangeDate,
  mode,
  placeholder,
  show,
}: DatePickerProps) {
  const { colors } = useTheme<typeof theme>()

  return Platform.OS === 'android' ? (
    <View>
      {show ? (
        <DateTimePickerModal
          date={value as Date}
          isVisible={show}
          mode={mode}
          onConfirm={() => {}}
          onCancel={() => {}}
        />
      ) : null}
      <Button
        style={{
          width: '100%',
          minHeight: 16,
          paddingHorizontal: 6,
          borderRadius: 12,
          borderWidth: 1,
        }}
        labelStyle={{
          color: colors.gray500,
          fontSize: 14,
          fontFamily: 'sora-regular',
        }}
      >
        {placeholder}
      </Button>
    </View>
  ) : (
    <DateTimePicker
      value={value as Date}
      mode={mode}
      is24Hour
      onChange={onChangeDate}
      minimumDate={new Date()}
    />
  )
}
