import { Platform, View } from 'react-native'

import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker'
import { Button, Text } from 'react-native-paper'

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
  function handleShowDateTimePicker() {
    return show ? (
      <DateTimePicker
        testID="dateTimePicker"
        value={value as Date}
        mode={mode}
        is24Hour
        onChange={onChangeDate}
        minimumDate={new Date()}
      />
    ) : null
  }

  function handleDateTimePickerOS() {
    return Platform.OS === 'android' ? (
      <View style={{}}>
        {handleShowDateTimePicker()}
        <Button
          style={{
            width: '100%',
            minHeight: 16,
            paddingHorizontal: 6,
          }}
          // px={6}
          // borderColor={colors.gray[300]}
          // borderWidth={1}
          // borderRadius={radii.lg}
          // justifyContent="flex-start"
          // bgColor="transparent"
        >
          <Text
          // color={colors.text[400]}
          // fontSize={fontSizes.md}
          // fontFamily={fonts.mono}
          >
            {placeholder}
          </Text>
        </Button>
      </View>
    ) : (
      <DateTimePicker
        testID="dateTimePicker"
        value={value as Date}
        mode={mode}
        is24Hour={true}
        onChange={onChangeDate}
        minimumDate={new Date()}
      />
    )
  }

  return handleDateTimePickerOS()
}
