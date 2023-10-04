import { useNavigation } from '@react-navigation/native'
import { useContext, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
    Keyboard,
    Platform,
    ScrollView,
    Text,
    TouchableWithoutFeedback,
    View,
    Image,
} from 'react-native'
import { TextInput, useTheme } from 'react-native-paper'
import Logo from '../../assets/logo.svg'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { AuthContext } from '../../contexts/AuthContext'
import { AuthNavigatorRoutesProps } from '../../routes/AuthRoutes'
import { ILoginRequestDTO } from '../../shared/ILogin'
import { theme } from '../../theme'

export function SignInScreen() {
    const { colors } = useTheme<typeof theme>()
    const navigation = useNavigation<AuthNavigatorRoutesProps>()
    const { loading, signIn } = useContext(AuthContext)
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
                        <Logo
                            width="100%"
                            height="60"
                            style={{ maxHeight: 100 }}
                        />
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
                                <CheckBoxComponent
                                    label={'Lembrar minha senha'}
                                    onPress={() => {
                                        setChecked(!checked)
                                    }}
                                    checked={checked}
                                    customCheckBoxStyles={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'flex-start',
                                    }}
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
                                <Checkbox.Android
                                    status={checked ? 'checked' : 'unchecked'}
                                />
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
                                await signIn(data)
                                // navigation.navigate('home')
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
                            {<Image source={require('../../assets/microsoftLogo.png')} />}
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
