import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { useTheme } from 'react-native-paper'
import { theme } from '../../../../theme'
import { ActiveTicketsScreen } from '../../../../screens/Profile/TicketsScreen/ActiveTicketsScreen'
import { PastTicketsScreen } from '../../../../screens/Profile/TicketsScreen/PastTicketsScreen'

type TicketsRoutes = {
  upcomingEvents: undefined
  pastEvents: undefined
}

export type TicketsNavigatorRoutesProps =
  NativeStackNavigationProp<TicketsRoutes>

const { Navigator, Screen } = createMaterialTopTabNavigator<TicketsRoutes>()

export default function TicketsRoutes() {
  const { colors } = useTheme<typeof theme>()

  return (
    <Navigator
      screenOptions={{
        animationEnabled: true,
        tabBarLabelStyle: {
          fontFamily: 'sora-medium',
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray400,
      }}
      initialRouteName="upcomingEvents"
    >
      <Screen
        name="upcomingEvents"
        options={{ tabBarLabel: 'Ativos' }}
        component={ActiveTicketsScreen}
      />
      <Screen
        name="pastEvents"
        options={{ tabBarLabel: 'Encerrados' }}
        component={PastTicketsScreen}
      />
    </Navigator>
  )
}
