import { StyleProp, Text, TouchableOpacity, View } from 'react-native'
import { customColors, theme } from '../../theme'
// import { CheckBox } from '@rneui/themed'
import { Feather } from '@expo/vector-icons'
import { ViewStyle } from 'react-native'
import { Checkbox, useTheme } from 'react-native-paper'

interface CheckBoxComponentProps {
    label: string
    labelStyle?: object
    onPress: () => void
    checked: boolean
    customCheckBoxStyles?: StyleProp<ViewStyle>
    errorMessage?: string | null
}

export function CheckBoxComponent({
    label,
    onPress,
    checked,
    labelStyle,
    customCheckBoxStyles,
    errorMessage = null,
}: CheckBoxComponentProps) {
    const { colors } = useTheme<typeof theme>()
    const invalid = !!errorMessage
    return (
        <TouchableOpacity style={customCheckBoxStyles} onPress={onPress}>
            <Checkbox.Android
                status={checked ? 'checked' : 'unchecked'}
                onPress={onPress}
                // iconType="material-community"
                // checkedIcon="checkbox-outline"
                // uncheckedIcon={'checkbox-blank-outline'}
                // checkedColor={colors.primary}
            />
            <Text
                style={[
                    {
                        fontSize: 14,
                        color: customColors.gray600,
                        marginLeft: 0,
                    },
                    labelStyle,
                ]}
            >
                {label}
            </Text>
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
        </TouchableOpacity>
    )
}
