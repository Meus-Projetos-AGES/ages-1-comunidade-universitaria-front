import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { HeaderComponent } from '../../components/HeaderComponent'
import { SignInScreen } from '../../screens/SignInScreen'
import { SignUpScreen } from '../../screens/SignUpScreen'
import InterestScreen from '../../screens/InterestsScreen'

type AuthRoutes = {
    signIn: undefined
    signUp: undefined
    interests: undefined
}

export type AuthNavigatorRoutesProps = NativeStackNavigationProp<AuthRoutes>

const { Navigator, Screen } = createNativeStackNavigator<AuthRoutes>()

export default function AuthRoutes() {
    const navigation = useNavigation<AuthNavigatorRoutesProps>()

    return (
        <Navigator
            screenOptions={{ headerShown: true }}
            initialRouteName="signIn"
        >
            <Screen
                name="signIn"
                component={SignInScreen}
                options={{ headerShown: false }}
            />
            <Screen
                name="signUp"
                component={SignUpScreen}
                options={{
                    header: () => (
                        <HeaderComponent
                            title="Criar conta"
                            goBackFunction={navigation.goBack}
                            canGoBack
                        />
                    ),
                }}
            />
            <Screen name="interests" component={InterestScreen} />
        </Navigator>
    )
}
