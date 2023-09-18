import { TouchableOpacity, Text, StyleProp } from 'react-native'
import { theme } from '../../theme'
import { CheckBox } from '@rneui/themed'
import { ViewStyle } from 'react-native'

interface CheckBoxComponentProps {
    label: string
    labelStyle?: object
    onPress: () => void
    checked: boolean
    customCheckBoxStyles?: StyleProp<ViewStyle>
}

export function CheckBoxComponent({
    label,
    labelStyle,
    onPress,
    checked,
    customCheckBoxStyles,
}: CheckBoxComponentProps) {
    return (
        <TouchableOpacity style={customCheckBoxStyles} onPress={onPress}>
            <CheckBox
                checked={checked}
                onPress={onPress}
                checkedColor={theme.colors.primary}
            />
            <Text
                style={[
                    {
                        fontSize: 14,
                        fontFamily: 'sora-bold',
                        color: theme.colors.gray600,
                    },
                    labelStyle,
                ]}
            >
                {label}
            </Text>
        </TouchableOpacity>
    )
}
