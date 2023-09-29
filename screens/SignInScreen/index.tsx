import { useNavigation } from '@react-navigation/native'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
    Keyboard,
    Platform,
    ScrollView,
    Text,
    TouchableWithoutFeedback,
    View,
} from 'react-native'
import { Checkbox, TextInput, useTheme } from 'react-native-paper'
import Logo from '../../assets/logo.svg'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { useAuth } from '../../hooks/useAuth'
import { AuthNavigatorRoutesProps } from '../../routes/AuthRoutes'
import { IUser } from '../../shared/IUser'
import { theme } from '../../theme'
import { authenticateUser } from '../../services/users/userService'
import { Queries, queryClient } from '../../services/query'

export function SignInScreen() {
    const { colors } = useTheme<typeof theme>()
    const navigation = useNavigation<AuthNavigatorRoutesProps>()
    const { loading } = useAuth()
    const [checked, setChecked] = useState(false)
    const [passwordVisible, setPasswordVisible] = useState<boolean>(false)
    const { control, handleSubmit, getValues } = useForm<IUser>({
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
                    <View style={{ paddingVertical: 50 }}>
                        <Logo width="100%" height="60" />
                    </View>
                    <View style={{ flex: 1, gap: 20 }}>
                        <View style={{ gap: 2 }}>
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
                                            placeholder="Senha"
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
                                        />
                                    )}
                                />
                            </View>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    paddingTop: 4,
                                }}
                                onTouchEnd={() => setChecked(!checked)}
                            >
                                {Platform.OS === 'android' ? (
                                    <Checkbox.Android
                                        status={
                                            checked ? 'checked' : 'unchecked'
                                        }
                                    />
                                ) : (
                                    <Checkbox.IOS
                                        status={
                                            checked ? 'checked' : 'unchecked'
                                        }
                                    />
                                )}
                                <Text style={{ fontSize: 14 }}>
                                    Lembrar minha senha
                                </Text>
                            </View>
                        </View>
                        <ButtonComponent
                            isLoading={loading}
                            content="Entrar"
                            onPress={handleSubmit(async () => {
                                const data = getValues()
                                await authenticateUser(data)
                                await queryClient.invalidateQueries(
                                    Queries.GET_USERS,
                                )
                                navigation.navigate('signUp');
                            })}
                        />
                        <Text
                            style={{
                                color: 'gray',
                                fontFamily: 'sora-semibold',
                                textAlign: 'center',
                            }}
                        >
                            ou
                        </Text>
                        <View
                            style={{
                                alignItems: 'center',
                                flexDirection: 'row',
                                borderRadius: 8,
                                borderWidth: Platform.OS === 'ios' ? 0.25 : 1,
                                borderColor: '#ddd',
                                backgroundColor: 'white',
                                shadowColor:
                                    Platform.OS === 'ios'
                                        ? '#00000033'
                                        : 'transparent',
                                shadowOffset: { width: 0, height: 0 },
                                shadowOpacity:
                                    Platform.OS === 'ios' ? 0.6 : null,
                                shadowRadius: 2,
                                paddingHorizontal: 20,
                                paddingVertical: 14,
                                gap: 20,
                            }}
                        >
                            {/* <MicrosoftIcon width={24} height={24} /> */}
                            <Text
                                style={{
                                    fontSize: 13,
                                    fontFamily: 'sora-medium',
                                    color: 'gray',
                                }}
                            >
                                Entrar com Microsoft
                            </Text>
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
