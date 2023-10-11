import { Platform, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { Button, Text, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

export interface TagComponentProps {
    content: string
    onPress: () => void
    mode?: 'text' | 'contained' | 'outlined' | 'elevated' | 'contained-tonal'
    isSelected: boolean
    customTagStyles?: StyleProp<ViewStyle>
    customTagTextStyles?: StyleProp<TextStyle>
}

export function TagComponent({
    content,
    onPress,
    mode = 'contained',
    isSelected = false,
    customTagStyles,
    customTagTextStyles,
}: TagComponentProps) {
    const { colors } = useTheme<typeof theme>()

    return (
        <Button
            style={[
                {
                    borderWidth: Platform.OS === 'ios' ? 0 : 0.25,
                    borderColor: isSelected ? colors.primary : colors.gray600,
                    shadowColor:
                        Platform.OS === 'android' && isSelected
                            ? 'transparent'
                            : colors.gray600,
                    shadowRadius: Platform.OS === 'ios' ? 2 : 0,
                    shadowOpacity: Platform.OS === 'ios' ? 0.35 : 0,
                },
                customTagStyles,
            ]}
            contentStyle={{
                backgroundColor: isSelected ? colors.primary : 'white',
            }}
            mode={mode}
            onPress={onPress}
        >
            <Text
                style={[
                    {
                        fontSize: 14,
                        fontFamily: 'sora-semibold',
                        color: isSelected ? 'white' : '#808080',
                    },
                    customTagTextStyles,
                ]}
            >
                {content}
            </Text>
        </Button>
    )
}
