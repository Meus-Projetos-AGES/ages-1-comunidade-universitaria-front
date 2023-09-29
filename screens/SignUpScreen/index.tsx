import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
    Keyboard,
    ScrollView,
    Text,
    TouchableWithoutFeedback,
    View,
} from 'react-native'
import { TextInput, useTheme } from 'react-native-paper'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { useAuth } from '../../hooks/useAuth'
import { ISignUp } from '../../shared/ISignUp'
import { theme } from '../../theme'
import { signUpSchema } from '../../utils/schemas/signUpSchema'
import { postUser } from '../../services/users/userService'

export function SignUpScreen() {
    const {
        colors: { gray500 },
    } = useTheme<typeof theme>()
    const { loading, signUp } = useAuth()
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
                                color: gray500,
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
                                    onPress={handleSubmit( async () => {
                                        const data = getValues()
                                        await postUser(data)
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
