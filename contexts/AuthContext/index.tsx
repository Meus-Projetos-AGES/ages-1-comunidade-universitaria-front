import { useNavigation } from '@react-navigation/native'
import { ReactNode, createContext, useEffect, useMemo, useState } from 'react'
import { AppNavigatorRoutesProps } from '../../routes/AppRoutes'
import Api from '../../services/api'
import { postLogin, postUser } from '../../services/users/userService'
import { ISignUp } from '../../shared/ICadastroUsuario'
import { ILoginRequestDTO } from '../../shared/ILogin'
import { parseJwt } from '../../utils/token'
// Storage
// import AsyncStorage from '@react-native-async-storage/async-storage'
import { TokenType } from '../../shared/ISignUp'

interface AuthContextDataProps {
    loading: boolean
    signed: boolean
    userData?: TokenType
    signIn: ({ email, password }: ILoginRequestDTO) => Promise<any> // TODO:
    signUp: (user: Partial<ISignUp>) => Promise<any> // TODO:
    signOut: () => void | Promise<void>
}

interface AuthContextProviderProps {
    children: ReactNode
    token?: string
}

const AuthContext = createContext<AuthContextDataProps>({
    loading: false,
    signed: false,
    userData: undefined,
    signIn: () => Promise.reject(),
    signOut: () => Promise.reject(),
    signUp: () => Promise.reject(),
})

function AuthProvider({ children, token: tkn }: AuthContextProviderProps) {
    const navigator = useNavigation<AppNavigatorRoutesProps>()
    const [loading, setLoading] = useState<boolean>(false)
    const [token, setToken] = useState<string>(tkn)
    const signed = useMemo(() => Boolean(token), [token])

    const userData = useMemo(() => {
        return parseJwt(token)
    }, [token])

    async function signIn(user: ILoginRequestDTO) {
        const { email, password } = user
        try {
            setLoading(true)
            const resp = await postLogin(email, password)
            // await AsyncStorage.setItem('token', resp.token)
            setToken(resp.token)

            return resp
        } catch (error) {
            console.log(error)
            // TODO: Toast de erro
            throw error
        } finally {
            setLoading(false)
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
            await signIn({ email, password })
            // TODO: Toast "Usuario criado com sucesso"

            return resp
        } catch (error: any) {
            console.log(error)

            // TODO: Toast de erro

            throw error
        } finally {
            setLoading(false)
        }
    }

    function signOut() {
        // await AsyncStorage.removeItem('token')
        setToken(undefined)
    }

    useEffect(() => {
        // TODO: Ainda acho que isso aqui é gambi
        if (signed) {
            navigator?.navigate('home')
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [signed])

    useEffect(() => {
        Api.interceptors.request.use((config) => {
            config.headers.Authorization = `Bearer ${token}`
            return config
        })

        Api.interceptors.response.use((response) => {
            if (response.status === 401) {
                alert('Sessão expirada')
                void signOut()
            }

            return response
        })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token])

    return (
        <AuthContext.Provider
            value={{
                loading,
                signed,
                signIn,
                signOut,
                signUp,
                userData,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext, AuthProvider }
