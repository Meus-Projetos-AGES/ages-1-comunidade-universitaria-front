import { useNavigation } from '@react-navigation/native'
import { ReactNode, createContext, useEffect, useState } from 'react'
import { Platform, ToastAndroid } from 'react-native'
import { AppNavigatorRoutesProps } from '../../routes/AppRoutes'
import { postLogin, postUser } from '../../services/users/userService'
import { ILogin } from '../../shared/ILogin'
import { ISignUp } from '../../shared/ISignUp'

interface AuthContextDataProps {
    loading: boolean
    signed: boolean
    signIn: ({ email, password }: ILogin) => Promise<void>
    signUp: ({
        name,
        lastName,
        college,
        email,
        password,
        confirmPassword,
    }: Partial<ISignUp>) => Promise<void>
    signOut: () => Promise<void>
}

interface AuthContextProviderProps {
    children: ReactNode
}

const AuthContext = createContext<AuthContextDataProps>(
    {} as AuthContextDataProps,
)

function AuthProvider({ children }: AuthContextProviderProps) {
    const { navigate } = useNavigation<AppNavigatorRoutesProps>()
    const [loading, setLoading] = useState<boolean>(false)
    const [signed, setSigned] = useState<boolean>(false)

    async function signIn({ email, password }: ILogin) {
        try {
            setLoading(true)
            const resp = await postLogin(email, password)

            setSigned(true)

            Platform.OS === 'android'
                ? ToastAndroid.showWithGravity(
                      'Logado',
                      ToastAndroid.SHORT,
                      ToastAndroid.TOP,
                  )
                : null
            setLoading(false)
            return resp
        } catch (error: any) {
            setLoading(false)
            console.log(error)

            // Platform.OS === 'android'
            //     ? ToastAndroid.showWithGravity(
            //           'Usuário ou senha incorreto(s)',
            //           ToastAndroid.SHORT,
            //           ToastAndroid.TOP,
            //       )
            //     : null

            return error
        }
    }

    async function signUp({
        name,
        lastName,
        college,
        email,
        password,
        confirmPassword,
    }: ISignUp) {
        try {
            setLoading(true)
            const resp = await postUser({
                name,
                lastName,
                college,
                email,
                password,
                confirmPassword,
            })
            //     const response = await new Promise((resolve, reject) =>
            //     setTimeout(reject, 1000),
            // )
            setSigned(true)

            Platform.OS === 'android'
                ? ToastAndroid.show('Usuário criado', ToastAndroid.TOP)
                : null
            setLoading(false)

            return resp
        } catch (error: any) {
            setLoading(false)
            console.log(error)

            Platform.OS === 'android'
                ? ToastAndroid.show('Erro ao criar usuário', ToastAndroid.TOP)
                : null

            return error
        }
    }

    async function signOut() {
        try {
            setLoading(true)
            const response = await new Promise((resolve) =>
                setTimeout(resolve, 1000),
            )
            //     const response = await new Promise((resolve, reject) =>
            //     setTimeout(reject, 1000),
            // )
            setSigned(false)

            setLoading(false)

            return response as Promise<void>
        } catch (error: any) {
            setLoading(false)
            console.log(error)

            return error
        }
    }

    useEffect(() => {
        if (signed) {
            navigate('home')
        }
    }, [signed])

    return (
        <AuthContext.Provider
            value={{
                loading,
                signed,
                signIn,
                signUp,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext, AuthProvider }
