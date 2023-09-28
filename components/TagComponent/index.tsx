import { Platform } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { customColors, theme } from '../../theme'

interface TagComponentProps {
    content: string
    onPress: () => void
    mode?: 'text' | 'contained' | 'outlined' | 'elevated' | 'contained-tonal'
    isSelected: boolean
}

export function TagComponent({
    content,
    onPress,
    mode = 'contained',
    isSelected = false,
}: TagComponentProps) {
    const { colors } = theme

    return (
        <Button
            style={{
                borderRadius: 25,
                borderWidth: Platform.OS === 'ios' ? 0 : 0.25,
                borderColor: isSelected ? colors.primary : customColors.gray600,
                shadowColor:
                    Platform.OS === 'android' && isSelected
                        ? 'transparent'
                        : customColors.gray600,
                shadowRadius: Platform.OS === 'ios' ? 2 : 0,
                shadowOpacity: Platform.OS === 'ios' ? 0.35 : 0,
                backgroundColor: isSelected ? colors.primary : 'white',
            }}
            mode={mode}
            onPress={onPress}
        >
            <Text
                style={{
                    fontSize: 14,
                    fontFamily: 'sora-semibold',
                    alignContent: 'center',
                    color: isSelected ? 'white' : '#808080',
                }}
            >
                {content}
            </Text>
        </Button>
    )
}
