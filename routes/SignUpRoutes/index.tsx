import { zodResolver } from '@hookform/resolvers/zod'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NativeStackNavigationProp } from '@react-navigation/native-stack/lib/typescript/src/types'
import { FormProvider, useForm } from 'react-hook-form'
import InterestScreen from '../../screens/InterestsScreen'
import { IInterests } from '../../shared/IInterests'
import { interestsSchema } from '../../utils/schemas/interestsSchema'

type SignUpRoutes = {
  interests: undefined
}

export type SignUpNavigatorRoutesProps = NativeStackNavigationProp<SignUpRoutes>

const { Navigator, Screen } = createNativeStackNavigator<SignUpRoutes>()

export default function SignUpRoutes() {
  const methods = useForm<IInterests>({
    mode: 'onChange',
    reValidateMode: 'onChange',
    resolver: zodResolver(interestsSchema),
  })

  return (
    <FormProvider {...methods}>
      <Navigator
        screenOptions={{ headerShown: true }}
        initialRouteName="interests"
      >
        <Screen
          name="interests"
          component={InterestScreen}
          options={{
            headerShown: false,
          }}
        />
      </Navigator>
    </FormProvider>
  )
}
