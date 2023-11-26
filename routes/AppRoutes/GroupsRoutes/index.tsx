import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { useContext, useState } from 'react'
import { View } from 'react-native'
import { ActionsBarComponent } from '../../../components/ActionsBarComponent'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { EventsContext } from '../../../contexts/EventsContext'
import { CreateGroup } from '../../../screens/CreateGroup'
import { GroupListScreen } from '../../../screens/GroupListScreen'
import { IGroup } from '../../../shared/IGroup'
import { FilterByTagsComponent } from '../../../components/FilterByTagsComponent'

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
        component={GroupListScreen}
        options={{
          header: () => (
            <View>
              <HeaderComponent title="Grupos" />
              <ActionsBarComponent
                actionsButtons={[
                  {
                    name: 'filter',
                    navigationFunction: () => setFilterIsOn(!filterIsOn),
                  },
                  {
                    name: 'plus',
                    navigationFunction: () => setFilterIsOn(!filterIsOn),
                  },
                ]}
                searchBarOptions={{
                  query: searchField,
                  onChangeText: (currentQuery: string) =>
                    setSearchField(currentQuery),
                }}
              />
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
              goBackFunction={() => navigation.navigate('groupList')}
            />
          ),
        }}
      />
    </Navigator>
  )
}
