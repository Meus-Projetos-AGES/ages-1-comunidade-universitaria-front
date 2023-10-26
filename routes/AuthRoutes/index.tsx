import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { FormProvider, useForm } from 'react-hook-form'
import { HeaderComponent } from '../../components/HeaderComponent'
import InterestScreen from '../../screens/InterestsScreen'
import { SignInScreen } from '../../screens/SignInScreen'
import { SignUpScreen } from '../../screens/SignUpScreen'
import { ISignUp } from '../../shared/ISignUp'
import { interestsSchema } from '../../utils/schemas/interestsSchema'
import { signUpSchema } from '../../utils/schemas/signUpSchema'

type AuthRoutes = {
  signIn: undefined
  signUp: undefined
  interests: undefined
}

export type AuthNavigatorRoutesProps = NativeStackNavigationProp<AuthRoutes>

const { Navigator, Screen } = createNativeStackNavigator<AuthRoutes>()

export default function AuthRoutes() {
  const navigation = useNavigation<AuthNavigatorRoutesProps>()
  const methods = useForm<ISignUp>({
    mode: 'onBlur',
    reValidateMode: 'onChange',
    resolver: zodResolver(
      navigation.getState()?.index === 1 ? signUpSchema : interestsSchema,
    ),
  })

  console.log(methods.watch())

  return (
    <FormProvider {...methods}>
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
    </FormProvider>
  )
}
