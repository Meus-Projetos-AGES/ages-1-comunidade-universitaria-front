import { useNavigation } from '@react-navigation/native'
import { useContext } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  Keyboard,
  Platform,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { useTheme } from 'react-native-paper'
import Logo from '../../assets/logo.svg'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { AuthContext } from '../../contexts/AuthContext'
import { AuthNavigatorRoutesProps } from '../../routes/AuthRoutes'
import { theme } from '../../theme'

export function SignInScreen() {
  const { signIn, loading } = useContext(AuthContext)
  const { colors } = useTheme<typeof theme>()
  const navigation = useNavigation<AuthNavigatorRoutesProps>()
  const { control, handleSubmit } = useForm<{ email: string }>({
    defaultValues: { email: '' },
  })

  async function signInWithEmail(email: string) {
    try {
      await signIn({ email, password: email })
    } catch (error) {
      console.error(error)
      alert(
        'Não foi possível entrar na POC. Confira se o backend está ativo e se os seeders foram executados.',
      )
    }
  }

  return (
    <TouchableWithoutFeedback
      onPress={Platform.OS === 'web' ? undefined : Keyboard.dismiss}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flex: 1, paddingHorizontal: 30 }}>
          <View
            style={{
              paddingVertical: 100,
            }}
          >
            <Logo width="100%" height="60" style={{ maxHeight: 100 }} />
          </View>
          <View style={{ flex: 1, gap: 20 }}>
            <View style={{ gap: 12 }}>
              <Controller
                control={control}
                name="email"
                rules={{ required: 'Informe seu e-mail' }}
                render={({ field: { onChange, value } }) => (
                  <InputComponent
                    placeholder="E-mail"
                    onChangeText={onChange}
                    value={value}
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                )}
              />
              <Text
                style={{
                  color: colors.gray700,
                  fontFamily: 'sora-regular',
                  fontSize: 12,
                }}
              >
                Para acessar a POC, você pode usar um destes e-mails de
                exemplo: artur@email.com ou julio@email.com.
              </Text>
              <ButtonComponent
                content="Entrar"
                onPress={handleSubmit(({ email }) => signInWithEmail(email))}
                isLoading={loading}
              />
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 4,
              paddingBottom: 50,
            }}
          >
            <Text
              style={{
                color: 'gray',
                fontFamily: 'sora-medium',
                fontSize: 13,
              }}
            >
              Não possui uma conta?
            </Text>
            <Text
              onPress={() => navigation.navigate('signUp')}
              style={{
                color: colors.primary,
                fontFamily: 'sora-medium',
                fontSize: 13,
              }}
            >
              Cadastre-se
            </Text>
          </View>
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  )
}
