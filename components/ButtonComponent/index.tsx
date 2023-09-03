import { Button, Text } from 'react-native-paper'
import { buttonComponentStyles } from './styles'

interface ButtonComponentProps {
    content: string
    onPress: () => void
    mode?: 'text' | 'contained' | 'outlined' | 'elevated' | 'contained-tonal'
}

export function ButtonComponent({
    content,
    onPress,
    mode = 'contained',
}: ButtonComponentProps) {
    const {
        buttonContainer,
        buttonOutlineContainer,
        textButton,
        textButtonOutline,
    } = buttonComponentStyles

    return (
        <Button
            style={
                mode === 'outlined'
                    ? [buttonContainer, buttonOutlineContainer]
                    : buttonContainer
            }
            mode={mode}
            onPress={onPress}
        >
            <Text
                style={
                    mode === 'outlined'
                        ? [textButton, textButtonOutline]
                        : textButton
                }
            >
                {content}
            </Text>
        </Button>
    )
}
