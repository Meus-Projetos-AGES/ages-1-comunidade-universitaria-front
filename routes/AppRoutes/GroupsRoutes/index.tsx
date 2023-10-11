import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { CreateGroup } from '../../../screens/CreateGroup'
import { GroupScreen } from '../../../screens/GroupListScreen'
import { IGroup } from '../../../shared/IGroup'
import { View } from 'react-native'
import { ActionsBarComponent } from '../../../components/ActionsBarComponent'
import { useContext, useState } from 'react'
import { EventsContext } from '../../../contexts/EventsContext'
import { FilterComponent } from '../../../components/FilterComponent'

type GroupsRoutes = {
    groupList: undefined
    groupDetails: undefined
    createGroup: IGroup
}

export type GroupsNavigatorRoutesProps = NativeStackNavigationProp<GroupsRoutes>

const { Navigator, Screen } = createNativeStackNavigator<GroupsRoutes>()

export default function GroupsRoutes() {
    const navigation = useNavigation<GroupsNavigatorRoutesProps>()
    const [filterIsOn, setFilterIsOn] = useState<boolean>(false)

    const { searchField, setSearchField } = useContext(EventsContext)

    return (
        <Navigator
            screenOptions={{ headerShown: true }}
            initialRouteName="groupList"
        >
            <Screen
                name="groupList"
                component={GroupScreen}
                options={{
                    header: () => (
                        <View style={{ paddingBottom: 20 }}>
                            <HeaderComponent title="Grupos" />
                            <ActionsBarComponent
                                actionsButtons={[
                                    {
                                        name: 'filter',
                                        navigationFunction: () =>
                                            setFilterIsOn(!filterIsOn),
                                    },
                                    {
                                        name: 'plus',
                                        navigationFunction: () =>
                                            navigation.navigate('createGroup'),
                                    },
                                ]}
                                searchBarOptions={{
                                    query: searchField,
                                    onChangeText: (currentQuery: string) =>
                                        setSearchField(currentQuery),
                                }}
                            />
                            {filterIsOn ? (
                                <FilterComponent
                                    tags={[
                                        {
                                            content: 'Esporte',
                                            isSelected: true,
                                            onPress: () => {},
                                        },
                                    ]}
                                />
                            ) : null}
                        </View>
                    ),
                }}
            />
            <Screen
                name="createGroup"
                component={CreateGroup}
                options={{
                    header: () => (
                        <HeaderComponent
                            title="Criar grupo"
                            canGoBack
                            goBackFunction={() =>
                                navigation.navigate('groupList')
                            }
                        />
                    ),
                }}
            />
        </Navigator>
    )
}
