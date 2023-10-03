import { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { customColors } from '../../theme'

interface ButtonComponentProps {
    content: string
    onPress: () => any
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
    return (
        <Button
            style={[
                {
                    width: '100%',
                    borderRadius: 50,
                    borderWidth: 1,
                    borderColor:
                        mode === 'outlined'
                            ? customColors.gray400
                            : customColors.primary,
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
                        color:
                            mode === 'outlined'
                                ? customColors.primary
                                : 'white',
                    },
                    customTextStyles,
                ]}
            >
                {content}
            </Text>
        </Button>
    )
}
