import { zodResolver } from '@hookform/resolvers/zod'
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
import { TextInput } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { AuthContext } from '../../contexts/AuthContext'
import { AuthNavigatorRoutesProps } from '../../routes/AuthRoutes'
import { ISignUp } from '../../shared/ICadastroUsuario'
import { customColors } from '../../theme'
import { signUpSchema } from '../../utils/schemas/signUpSchema'

export function SignUpScreen() {
    const { loading, signUp } = useContext(AuthContext)
    const {
        control,
        getValues,
        handleSubmit,
        formState: { errors },
    } = useForm<ISignUp>({
        defaultValues: {
            name: '',
            lastName: '',
            college: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        mode: 'onSubmit',
        reValidateMode: 'onChange',
        resolver: zodResolver(signUpSchema),
    })
    const [passwordVisible, setPasswordVisible] = useState<boolean>(false)
    const navigator = useNavigation<AuthNavigatorRoutesProps>()

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={{ flex: 1 }}>
                    <View
                        style={{
                            flex: 1,
                            paddingHorizontal: 30,
                            paddingTop: 50,
                        }}
                    >
                        <Text
                            style={{
                                fontFamily: 'sora-bold',
                                fontSize: 14,
                                color: customColors.gray500,
                                paddingBottom: 20,
                            }}
                        >
                            Dados Pessoais
                        </Text>
                        <View style={{ flex: 1, gap: 6 }}>
                            <View style={{ width: '100%' }}>
                                <Controller
                                    control={control}
                                    name="name"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Nome"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={errors.name?.message}
                                        />
                                    )}
                                />
                            </View>
                            <View style={{ width: '100%' }}>
                                <Controller
                                    control={control}
                                    name="lastName"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Sobrenome"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={
                                                errors.lastName?.message
                                            }
                                        />
                                    )}
                                />
                            </View>
                            <View style={{ width: '100%' }}>
                                <Controller
                                    control={control}
                                    name="college"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Instituição de ensino"
                                            onChangeText={onChange}
                                            value={value}
                                            errorMessage={
                                                errors.college?.message
                                            }
                                        />
                                    )}
                                />
                            </View>
                            <View style={{ width: '100%' }}>
                                <Controller
                                    control={control}
                                    name="email"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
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
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Criar Senha"
                                            onChangeText={onChange}
                                            value={value}
                                            secureTextEntry={!passwordVisible}
                                            right={
                                                <TextInput.Icon
                                                    icon={
                                                        passwordVisible
                                                            ? 'eye'
                                                            : 'eye-off'
                                                    }
                                                    onPress={() =>
                                                        setPasswordVisible(
                                                            !passwordVisible,
                                                        )
                                                    }
                                                />
                                            }
                                            errorMessage={
                                                errors.password?.message
                                            }
                                        />
                                    )}
                                />
                            </View>
                            <View style={{ width: '100%' }}>
                                <Controller
                                    control={control}
                                    name="confirmPassword"
                                    render={({
                                        field: { onChange, value },
                                    }) => (
                                        <InputComponent
                                            placeholder="Confirmar Senha"
                                            onChangeText={onChange}
                                            value={value}
                                            secureTextEntry={!passwordVisible}
                                            right={
                                                <TextInput.Icon
                                                    icon={
                                                        passwordVisible
                                                            ? 'eye'
                                                            : 'eye-off'
                                                    }
                                                    onPress={() =>
                                                        setPasswordVisible(
                                                            !passwordVisible,
                                                        )
                                                    }
                                                />
                                            }
                                            errorMessage={
                                                errors.confirmPassword?.message
                                            }
                                        />
                                    )}
                                />
                            </View>
                            <View style={{ paddingTop: 30 }}>
                                <ButtonComponent
                                    isLoading={loading}
                                    content="Avançar"
                                    onPress={handleSubmit(async () => {
                                        const data = getValues()
                                        await signUp(data)
                                        navigator.navigate('interests')
                                    })}
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </TouchableWithoutFeedback>
    )
}
