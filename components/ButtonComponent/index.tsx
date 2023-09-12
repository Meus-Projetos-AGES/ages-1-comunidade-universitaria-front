import { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { Button, Text, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

interface ButtonComponentProps {
    content: string
    onPress: () => void
    mode?: 'text' | 'contained' | 'outlined' | 'elevated' | 'contained-tonal'
    customButtonStyles?: StyleProp<ViewStyle>
    customTextStyles?: StyleProp<TextStyle>
    isLoading?: boolean
}

export function ButtonComponent({
    content,
    onPress,
    mode = 'contained',
    customButtonStyles,
    customTextStyles,
    isLoading = false,
}: ButtonComponentProps) {
    const { colors } = useTheme<typeof theme>()

    return (
        <Button
            style={[
                {
                    width: '100%',
                    borderRadius: 50,
                    borderWidth: 1,
                    borderColor:
                        mode === 'outlined' ? colors.gray400 : colors.primary,
                },
                customButtonStyles,
            ]}
            mode={mode}
            onPress={onPress}
            loading={isLoading}
        >
            <Text
                style={[
                    {
                        fontSize: 16,
                        fontFamily: 'sora-bold',
                        paddingVertical: 6,
                        color: mode === 'outlined' ? colors.primary : 'white',
                    },
                    customTextStyles,
                ]}
            >
                {content}
            </Text>
        </Button>
    )
}
