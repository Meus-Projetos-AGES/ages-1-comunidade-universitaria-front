import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigation } from '@react-navigation/native'
import { Controller, useForm } from 'react-hook-form'
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native'
import { ButtonComponent } from '../../components/ButtonComponent'
import { InputComponent } from '../../components/InputComponent'
import { AuthNavigatorRoutesProps } from '../../routes/AuthRoutes'
import { ISignUp } from '../../shared/ISignUp'
import { signUpSchema } from '../../utils/schemas/signUpSchema'
import { styles } from './styles'

export default function SignUpScreen() {
    const navigation = useNavigation<AuthNavigatorRoutesProps>()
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
    const {
        signUpContainer,
        signUpFormContainer,
        signUpFormTitle,
        signUpForm,
        signUpField,
    } = styles

    function dismissKeyboard() {
        Keyboard.dismiss()
    }

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <View style={signUpContainer}>
                <View style={signUpFormContainer}>
                    <Text style={signUpFormTitle}>Dados Pessoais</Text>
                    <View style={signUpForm}>
                        <View style={signUpField}>
                            <Controller
                                control={control}
                                name="name"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Nome"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.name?.message}
                                    />
                                )}
                            />
                        </View>
                        <View style={signUpField}>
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
                        <View style={signUpField}>
                            <Controller
                                control={control}
                                name="college"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Instituição de ensino"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.college?.message}
                                    />
                                )}
                            />
                        </View>
                        <View style={signUpField}>
                            <Controller
                                control={control}
                                name="email"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="E-mail"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.email?.message}
                                    />
                                )}
                            />
                        </View>
                        <View style={signUpField}>
                            <Controller
                                control={control}
                                name="password"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Criar Senha"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={errors.password?.message}
                                    />
                                )}
                            />
                        </View>
                        <View style={signUpField}>
                            <Controller
                                control={control}
                                name="confirmPassword"
                                render={({ field: { onChange, value } }) => (
                                    <InputComponent
                                        placeholder="Confirmar Senha"
                                        onChangeText={onChange}
                                        value={value}
                                        errorMessage={
                                            errors.confirmPassword?.message
                                        }
                                    />
                                )}
                            />
                        </View>
                        <View style={{ paddingTop: 30 }}>
                            <ButtonComponent
                                content="Avançar"
                                onPress={handleSubmit(getValues)}
                            />
                        </View>
                    </View>
                </View>
            </View>
        </TouchableWithoutFeedback>
    )
}
