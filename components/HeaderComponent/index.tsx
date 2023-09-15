import { Platform, StyleProp, View, ViewStyle } from 'react-native'
import {
    Appbar,
    IconButton,
    Searchbar,
    Text,
    useTheme,
} from 'react-native-paper'
import { theme } from '../../theme'

const { Header } = Appbar

interface ActionsButtonsProps {
    name: 'plus' | 'filter'
    navigationFunction: () => void
}

interface SearchbarOptionsProps {
    onChangeText: (query: string) => void
    value: string
}

interface HeaderComponentProps {
    title: string
    canGoBack?: boolean
    goBackFunction?: () => void
    customHeaderStyles?: StyleProp<ViewStyle>
    actionsButtons?: ActionsButtonsProps[]
    searchBarOptions?: SearchbarOptionsProps
}

export function HeaderComponent({
    title,
    canGoBack = false,
    goBackFunction,
    customHeaderStyles,
    actionsButtons = [],
    searchBarOptions,
}: HeaderComponentProps) {
    const { colors } = useTheme<typeof theme>()

    return (
        <Header
            style={[
                {
                    height: 80,
                    paddingHorizontal: 20,
                    paddingTop: Platform.OS === 'ios' ? 0 : 20,
                    backgroundColor: 'white',
                    flexDirection: 'column',
                    gap: 30,
                },
                customHeaderStyles,
            ]}
        >
            <View style={{ alignItems: 'center', flexDirection: 'row' }}>
                {canGoBack ? (
                    <IconButton
                        mode="contained-tonal"
                        icon="arrow-left"
                        size={18}
                        iconColor={colors.primary}
                        containerColor={colors.lightBlue}
                        onPress={goBackFunction}
                    />
                ) : null}
                <View style={{ flex: 1, paddingRight: 32 }}>
                    <Text
                        style={{
                            textAlign: canGoBack ? 'center' : 'left',
                            color: colors.primary,
                            fontFamily: 'sora-semibold',
                            fontSize: 24,
                        }}
                    >
                        {title}
                    </Text>
                </View>
            </View>
            {actionsButtons?.length > 0 ? (
                <View
                    style={{
                        flex: 1,
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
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
            ) : null}
        </Header>
    )
}
