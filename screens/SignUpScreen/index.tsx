import { useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import {
  Keyboard,
  ScrollView,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { TextInput } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { AuthNavigatorRoutesProps } from '../../routes/AuthRoutes'
import { ISignUp } from '../../shared/ISignUp'

export function SignUpScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useFormContext<ISignUp>()
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false)
  const navigation = useNavigation<AuthNavigatorRoutesProps>()

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flex: 1, paddingVertical: 10 }}>
          <View
            style={{
              flex: 1,
              paddingHorizontal: 30,
              paddingTop: 20,
            }}
          >
            <View style={{ flex: 1, gap: 6 }}>
              <View style={{ width: '100%' }}>
                <Controller
                  control={control}
                  name="firstName"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="Nome"
                      onChangeText={onChange}
                      value={value}
                      errorMessage={errors.firstName?.message}
                    />
                  )}
                />
              </View>
              <View style={{ width: '100%' }}>
                <Controller
                  control={control}
                  name="lastName"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="Sobrenome"
                      onChangeText={onChange}
                      value={value}
                      errorMessage={errors.lastName?.message}
                    />
                  )}
                />
              </View>
              <View style={{ width: '100%' }}>
                <Controller
                  control={control}
                  name="userName"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="Nome de usuário"
                      onChangeText={onChange}
                      value={value}
                      errorMessage={errors.userName?.message}
                    />
                  )}
                />
              </View>
              <View style={{ width: '100%' }}>
                <Controller
                  control={control}
                  name="communities"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="Instituição de ensino"
                      onChangeText={onChange}
                      value={value}
                      errorMessage={errors.communities?.message}
                    />
                  )}
                />
              </View>
              <View style={{ width: '100%' }}>
                <Controller
                  control={control}
                  name="email"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="E-mail"
                      onChangeText={onChange}
                      value={value}
                      errorMessage={errors.email?.message}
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
                      placeholder="Criar Senha"
                      onChangeText={onChange}
                      value={value}
                      secureTextEntry={!passwordVisible}
                      right={
                        <TextInput.Icon
                          icon={passwordVisible ? 'eye' : 'eye-off'}
                          onPress={() => setPasswordVisible(!passwordVisible)}
                        />
                      }
                      errorMessage={errors.password?.message}
                    />
                  )}
                />
              </View>
              <View style={{ width: '100%' }}>
                <Controller
                  control={control}
                  name="confirmPassword"
                  render={({ field: { onChange, value } }) => (
                    <InputComponent
                      placeholder="Confirmar Senha"
                      onChangeText={onChange}
                      value={value}
                      secureTextEntry={!passwordVisible}
                      right={
                        <TextInput.Icon
                          icon={passwordVisible ? 'eye' : 'eye-off'}
                          onPress={() => setPasswordVisible(!passwordVisible)}
                        />
                      }
                      errorMessage={errors.confirmPassword?.message}
                    />
                  )}
                />
              </View>
              <View style={{ paddingTop: 30 }}>
                <ButtonComponent
                  content="Avançar"
                  onPress={handleSubmit(() => navigation.navigate('interests'))}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  )
}
