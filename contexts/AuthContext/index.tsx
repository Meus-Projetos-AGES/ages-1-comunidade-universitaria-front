import { ReactNode, createContext, useState } from 'react'
import { ISignIn } from '../../shared/ISignIn'
import { ISignUp } from '../../shared/ISignUp'

interface AuthContextDataProps {
    loading: boolean
    signed: boolean
    signIn: ({ email, password }: ISignIn) => Promise<void>
    signUp: ({
        name,
        lastName,
        college,
        email,
        password,
        confirmPassword,
    }: ISignUp) => Promise<void>
    signOut: () => Promise<void>
}

interface AuthContextProviderProps {
    children: ReactNode
}

const AuthContext = createContext<AuthContextDataProps>(
    {} as AuthContextDataProps,
)

function AuthProvider({ children }: AuthContextProviderProps) {
    const [loading, setLoading] = useState<boolean>(false)
    const [signed, setSigned] = useState<boolean>(false)

    async function signIn({ email, password }: ISignIn) {
        try {
            setLoading(true)
            const response = await new Promise((resolve) =>
                setTimeout(resolve, 1000),
            )
            setSigned(true)

            setLoading(false)

            return response as Promise<void>
        } catch (error: any) {
            setLoading(false)
            console.log(error)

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
            const response = await new Promise((resolve) =>
                setTimeout(resolve, 1000),
            )
            setSigned(true)

            setLoading(false)

            return response as Promise<void>
        } catch (error: any) {
            setLoading(false)
            console.log(error)

            return error
        }
    }

    async function signOut() {
        try {
            setLoading(true)
            const response = await new Promise((resolve) =>
                setTimeout(resolve, 1000),
            )
            setSigned(false)

            setLoading(false)

            return response as Promise<void>
        } catch (error: any) {
            setLoading(false)
            console.log(error)

            return error
        }
    }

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
