import { Entypo } from '@expo/vector-icons'
import { ReactNode } from 'react'
import { Card, useTheme } from 'react-native-paper'
import { theme } from '../../../../../theme'

interface TabProfileComponentProps {
    icon: () => ReactNode
    label: string
    onPress: () => void
    hasRightContent?: boolean
}

export function TabProfileComponent({
    icon,
    label,
    onPress,
    hasRightContent = true,
}: TabProfileComponentProps) {
    const { colors } = useTheme<typeof theme>()

    return (
        <Card
            mode="contained"
            style={{
                width: '100%',
                height: 60,
                backgroundColor: 'transparent',
            }}
            onPress={onPress}
        >
            <Card.Title
                title={label}
                left={icon}
                titleStyle={{
                    fontFamily: 'sora-semibold',
                    fontSize: 13,
                    color: colors.gray700,
                }}
                right={
                    hasRightContent
                        ? () => (
                              <Entypo
                                  name="chevron-small-right"
                                  size={24}
                                  color={colors.gray600}
                              />
                          )
                        : null
                }
            />
        </Card>
    )
}
