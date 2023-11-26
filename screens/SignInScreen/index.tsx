import { useNavigation } from '@react-navigation/native'
import { useContext, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  Keyboard,
  ScrollView,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { TextInput, useTheme } from 'react-native-paper'
import Logo from '../../assets/logo.svg'
import { ButtonComponent } from '../../components/ButtonComponent'
import { CheckboxComponent } from '../../components/CheckboxComponent'
import { InputComponent } from '../../components/InputComponent'
import { AuthContext } from '../../contexts/AuthContext'
import { AuthNavigatorRoutesProps } from '../../routes/AuthRoutes'
import { ILoginRequestDTO } from '../../shared/ILogin'
import { theme } from '../../theme'

export function SignInScreen() {
  const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
  const { signIn, loading } = useContext(AuthContext)
  const { colors } = useTheme<typeof theme>()
  const navigation = useNavigation<AuthNavigatorRoutesProps>()
  const [checked, setChecked] = useState(false)
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false)
  const { control, handleSubmit, getValues } = useForm<ILoginRequestDTO>({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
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
            <Text>{BASE_URL}</Text>
          </View>
          <View style={{ flex: 1, gap: 20 }}>
            <View style={{ gap: 6 }}>
              <View style={{ width: '100%' }}>
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="E-mail"
                      onChangeText={onChange}
                      value={value}
                      autoCapitalize="none"
                    />
                  )}
                />
              </View>
              <View style={{ width: '100%' }}>
                <Controller
                  control={control}
                  name="password"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="Senha"
                      onChangeText={onChange}
                      value={value}
                      secureTextEntry={!passwordVisible}
                      right={
                        <TextInput.Icon
                          icon={passwordVisible ? 'eye' : 'eye-off'}
                          onPress={() => setPasswordVisible(!passwordVisible)}
                        />
                      }
                    />
                  )}
                />
                <CheckboxComponent
                  label="Lembrar minha senha"
                  onPress={() => setChecked(!checked)}
                  checked={checked}
                />
              </View>
            </View>
            <ButtonComponent
              content="Entrar"
              onPress={handleSubmit(async () => {
                const data = getValues()
                await signIn(data)
              })}
              isLoading={loading}
            />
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
