import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { FormProvider, useForm } from 'react-hook-form'
import { HeaderComponent } from '../../components/HeaderComponent'
import { SignInScreen } from '../../screens/SignInScreen'
import { SignUpScreen } from '../../screens/SignUpScreen'
import { IInterests } from '../../shared/IInterests'
import { ISignUp } from '../../shared/ISignUp'
import { signUpSchema } from '../../utils/schemas/signUpSchema'

type AuthRoutes = {
  signIn: undefined
  signUp: undefined
}

export type AuthNavigatorRoutesProps = NativeStackNavigationProp<AuthRoutes>

const { Navigator, Screen } = createNativeStackNavigator<AuthRoutes>()

export default function AuthRoutes() {
  const navigation = useNavigation<AuthNavigatorRoutesProps>()
  const methods = useForm<ISignUp & IInterests>({
    mode: 'onBlur',
    reValidateMode: 'onChange',
    resolver: zodResolver(signUpSchema),
  })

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
      </Navigator>
    </FormProvider>
  )
}
