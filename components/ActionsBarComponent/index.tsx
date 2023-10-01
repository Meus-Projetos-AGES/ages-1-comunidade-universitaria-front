import { View } from 'react-native'
import { IconButton, Searchbar, useTheme } from 'react-native-paper'
import { theme } from '../../theme'

interface SearchbarOptionsProps {
    onChangeText: (query: string) => void
    value: string
}

interface ActionsButtonsProps {
    name: 'plus' | 'filter'
    navigationFunction: () => void
}

interface ActionsBarComponentProps {
    actionsButtons?: ActionsButtonsProps[]
    searchBarOptions?: SearchbarOptionsProps
}

export function ActionsBarComponent({
    actionsButtons,
    searchBarOptions,
}: ActionsBarComponentProps) {
    const { colors } = useTheme<typeof theme>()

    return (
        <View
            style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingHorizontal: 20,
                paddingTop: 10,
                gap: 20,
            }}
        >
            <Searchbar
                placeholder="Pesquisar"
                placeholderTextColor={colors.gray500}
                style={{
                    flex: 1,
                    backgroundColor: colors.gray200,
                    height: 42,
                }}
                inputStyle={{
                    alignSelf: 'center',
                    fontFamily: 'sora-medium',
                    fontSize: 14,
                    color: colors.gray600,
                }}
                loading={false}
                onChangeText={searchBarOptions?.onChangeText}
                value={searchBarOptions?.value}
            />
            <View style={{ flexDirection: 'row' }}>
                {actionsButtons.map(({ name, navigationFunction }) => (
                    <IconButton
                        key={name}
                        mode="contained-tonal"
                        icon={name}
                        size={18}
                        iconColor={colors.primary}
                        containerColor={colors.lightBlue}
                        onPress={navigationFunction}
                    />
                ))}
            </View>
        </View>
    )
}
