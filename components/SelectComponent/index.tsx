import { AntDesign, Feather } from '@expo/vector-icons'
import { Platform, View } from 'react-native'
import { SelectList, SelectListProps } from 'react-native-dropdown-select-list'
import { Text, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

interface SelectComponentProps extends SelectListProps {
  errorMessage?: string | null
}

export function SelectComponent({
  setSelected,
  data,
  errorMessage = null,
  ...props
}: SelectComponentProps) {
  const { colors } = useTheme<typeof theme>()
  const invalid = !!errorMessage

  return (
    <View style={{ gap: 5 }}>
      <SelectList
        data={data}
        placeholder="Instituição de ensino"
        fontFamily="sora-regular"
        boxStyles={{
          backgroundColor: 'white',
          alignItems: 'center',
          borderRadius: 8,
          borderWidth: Platform.OS === 'ios' ? 0.25 : 1,
          borderColor: invalid ? colors.error : colors.gray200,
          shadowColor: Platform.OS === 'ios' ? '#00000033' : 'transparent',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: Platform.OS === 'ios' ? 0.6 : null,
          shadowRadius: 2,
          height: 62,
        }}
        inputStyles={{
          fontSize: 14,
          color: colors.gray500,
        }}
        dropdownStyles={{
          backgroundColor: 'white',
          borderRadius: 8,
          borderWidth: Platform.OS === 'ios' ? 0.25 : 1,
          borderColor: colors.gray200,
          shadowColor: Platform.OS === 'ios' ? '#00000033' : 'transparent',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: Platform.OS === 'ios' ? 0.6 : null,
          shadowRadius: 2,
        }}
        dropdownTextStyles={{
          fontSize: 14,
          color: colors.gray500,
        }}
        closeicon={<AntDesign name="close" size={20} color={colors.gray300} />}
        searchPlaceholder="Pesquisar"
        save="key"
        setSelected={setSelected}
        {...props}
      />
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
