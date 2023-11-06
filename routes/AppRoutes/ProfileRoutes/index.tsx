import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { HeaderComponent } from '../../../components/HeaderComponent'
import { AccountInfoScreen } from '../../../screens/Profile/AccountInfoScreen'
import { ProfileScreen } from '../../../screens/Profile/ProfileScreen'
import { SettingsScreen } from '../../../screens/Profile/SettingsScreen'
import { MyEventsScreen } from '../../../screens/Profile/MyEventsScreen'

export type ProfileRoutes = {
  profileInfo: undefined
  accountInfo: undefined
  myEvents: undefined
  settings: undefined
}

export type ProfileNavigatorRoutesProps =
  NativeStackNavigationProp<ProfileRoutes>

const { Navigator, Screen } = createNativeStackNavigator<ProfileRoutes>()

export function ProfileRoutes() {
  const navigation = useNavigation<ProfileNavigatorRoutesProps>()

  return (
    <Navigator
      screenOptions={{ headerShown: true }}
      initialRouteName="profileInfo"
    >
      <Screen
        name="profileInfo"
        component={ProfileScreen}
        options={{
          header: () => <HeaderComponent title="Perfil" />,
        }}
      />
      <Screen
        name="accountInfo"
        component={AccountInfoScreen}
        options={{
          header: () => (
            <HeaderComponent
              title="Informações"
              canGoBack
              goBackFunction={() => navigation.navigate('profileInfo')}
            />
          ),
        }}
      />
      <Screen
        name="myEvents"
        component={MyEventsScreen}
        options={{
          header: () => (
            <HeaderComponent
              title="Meus Eventos"
              canGoBack
              goBackFunction={() => navigation.navigate('profileInfo')}
            />
          ),
        }}
      />
      <Screen
        name="settings"
        component={SettingsScreen}
        options={{
          header: () => (
            <HeaderComponent
              title="Configurações"
              canGoBack
              goBackFunction={() => navigation.navigate('profileInfo')}
            />
          ),
        }}
      />
    </Navigator>
  )
}
