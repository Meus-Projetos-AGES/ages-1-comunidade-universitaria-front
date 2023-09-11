import { Feather } from '@expo/vector-icons'
import { View } from 'react-native'
import { Text, TextInput, TextInputProps } from 'react-native-paper'
import { theme } from '../../theme'
import { inputComponentStyles } from './styles'

interface InputComponentProps extends TextInputProps {
    errorMessage?: string | null
}

export function InputComponent({
    errorMessage = null,
    ...props
}: InputComponentProps) {
    const {
        colors: { error },
    } = theme
    const { inputContainer, input } = inputComponentStyles
    const invalid = !!errorMessage

    return (
        <View style={inputContainer}>
            <TextInput
                placeholderTextColor="#B5B5B5"
                style={{
                    fontSize: 14,
                    fontFamily: 'sora-semibold',
                    paddingVertical: 4,
                }}
                contentStyle={input}
                outlineStyle={{
                    borderRadius: 8,
                    borderWidth: 1,
                    backgroundColor: 'white',
                }}
                error={invalid}
                outlineColor="#BBB"
                mode="outlined"
                {...props}
            />
            {invalid ? (
                <View style={{ flexDirection: 'row', gap: 4 }}>
                    <Feather name="alert-circle" size={16} color={error} />
                    <Text
                        style={{
                            color: error,
                            fontSize: 13,
                            fontFamily: 'sora-regular',
                        }}
                    >
                        {errorMessage}
                    </Text>
                </View>
            ) : null}
        </View>
    )
}
