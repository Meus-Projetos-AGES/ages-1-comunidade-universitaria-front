import { useContext, useState } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import {
  Keyboard,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  View,
} from 'react-native'
import { TextInput } from 'react-native-paper'
import { useQuery } from 'react-query'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { SelectComponent } from '../../components/SelectComponent'
import { AuthContext } from '../../contexts/AuthContext'
import {
  fetchCommunities,
  putUserCommunities,
} from '../../services/communities/communityService'
import { Queries } from '../../services/query'
import { ISignUp } from '../../shared/ISignUp'

export function SignUpScreen() {
  const { signUp, loading, userData } = useContext(AuthContext)
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useFormContext<ISignUp>()
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false)
  const { firstName, lastName, email, userName } = watch()
  const { data: communities } = useQuery(
    [Queries.GET_COMMUNITIES],
    fetchCommunities,
    {
      refetchOnWindowFocus: true,
      staleTime: 1000 * 60 * 2, // 2 minutes
    },
  )
  const communitiesValue = communities?.map(({ id, name }) => {
    return { key: id, value: name }
  })

  async function handleSignUp() {
    await signUp({
      firstName,
      lastName,
      email,
      userName,
      description: '',
      communities: watch('communities'),
      isActive: true,
    })
    await putUserCommunities(userData.userId, watch('communities'))
  }

  return (
    <TouchableWithoutFeedback
      onPress={Platform.OS === 'web' ? undefined : Keyboard.dismiss}
    >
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
                  defaultValue={undefined}
                  render={({ field: { onChange } }) => (
                    <SelectComponent
                      setSelected={onChange}
                      data={communitiesValue}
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
                  isLoading={loading}
                  content="Avançar"
                  onPress={handleSubmit(handleSignUp)}
                />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  )
}
