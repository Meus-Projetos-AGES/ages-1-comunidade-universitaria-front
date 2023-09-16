import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { CreateGroup } from '../../../screens/CreateGroup'
import EventDetailsScreen from '../../../screens/EventDetailsScreen'
import { GroupScreen } from '../../../screens/GroupListScreen'
import { IGroup } from '../../../shared/IGroup'

type GroupsRoutes = {
    groupList: undefined
    groupDetails: undefined
    CreateGroup: IGroup
}

export type GroupsNavigatorRoutesProps = NativeStackNavigationProp<GroupsRoutes>

const { Navigator, Screen } = createNativeStackNavigator<GroupsRoutes>()

export default function GroupsRoutes() {
    const navigation = useNavigation<GroupsNavigatorRoutesProps>()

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
                        <HeaderComponent
                            title="Grupos"
                            rightButton="add"
                            navigateRightButton={() =>
                                navigation.navigate('CreateGroup')
                            }
                        />
                    ),
                }}
            />
            <Screen
                name="groupDetails"
                component={EventDetailsScreen}
                options={{ headerShown: false }}
            />
            <Screen
                name="CreateGroup"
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
