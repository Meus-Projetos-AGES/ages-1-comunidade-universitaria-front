import { Platform, View } from 'react-native'
import { Text, TextInput, TextInputProps, useTheme } from 'react-native-paper'

import { Feather } from '@expo/vector-icons'
import { customColors, theme } from '../../theme'

interface InputComponentProps extends TextInputProps {
    errorMessage?: string | null
}

export function InputComponent({
    errorMessage = null,
    ...props
}: InputComponentProps) {
    const { colors } = useTheme<typeof theme>()
    const invalid = !!errorMessage

    return (
        <View style={{ gap: 5 }}>
            <TextInput
                placeholderTextColor="#B5B5B5"
                style={{
                    fontSize: 14,
                    paddingVertical: 4,
                    shadowColor:
                        Platform.OS === 'ios' ? '#00000033' : 'transparent',
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: Platform.OS === 'ios' ? 0.6 : null,
                    shadowRadius: 2,
                }}
                contentStyle={{
                    color: customColors.gray500,
                }}
                outlineStyle={{
                    borderRadius: 8,
                    borderWidth: Platform.OS === 'ios' ? 0.25 : 1,
                    borderColor: invalid ? colors.error : '#ddd',
                }}
                error={invalid}
                outlineColor="#BBB"
                mode="outlined"
                {...props}
            />
            {invalid ? (
                <View style={{ flexDirection: 'row', gap: 4 }}>
                    <Feather
                        name="alert-circle"
                        size={14}
                        color={colors.error}
                    />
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
