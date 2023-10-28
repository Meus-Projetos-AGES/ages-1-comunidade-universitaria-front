import { ReactNode, createContext, useEffect, useMemo, useState } from 'react'
import Api from '../../services/api'
import {
  postLogin,
  postRefreshToken,
  postUser,
  putUserTags,
} from '../../services/users/userService'
import { ILoginRequestDTO, ILoginResponseDTO } from '../../shared/ILogin'
// Storage
// import AsyncStorage from '@react-native-async-storage/async-storage'
import { IRefreshToken } from '../../shared/IRefreshToken'
import { ISignUpRequestDTO } from '../../shared/ISignUp'
import { TokenType } from '../../shared/IUser'
import { parseJwt } from '../../utils/token'

interface AuthContextDataProps {
  loading: boolean
  signed: boolean
  userData?: TokenType
  refreshToken: () => Promise<IRefreshToken>
  signIn: ({ email, password }: ILoginRequestDTO) => Promise<ILoginResponseDTO>
  signUp: (user: ISignUpRequestDTO) => Promise<ISignUpRequestDTO>
  signOut: () => void | Promise<void>
  updateUserTags: (userId: number, tagsId: number[]) => Promise<number[]>
}

interface AuthContextProviderProps {
  children: ReactNode
  token?: string
}

const AuthContext = createContext<AuthContextDataProps>({
  loading: false,
  signed: false,
  userData: undefined,
  refreshToken: () => Promise.reject(),
  signIn: () => Promise.reject(),
  signOut: () => Promise.reject(),
  signUp: () => Promise.reject(),
  updateUserTags: () => Promise.reject(),
})

function AuthProvider({ children, token: tkn }: AuthContextProviderProps) {
  const [loading, setLoading] = useState<boolean>(false)
  const [token, setToken] = useState<string>(tkn)
  const signed = useMemo(() => Boolean(token), [token])

  const userData = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return parseJwt(token)
  }, [token])

  useEffect(() => {
    console.log(token)
    // eslint-disable-next-line prettier/prettier
    async () => await refreshToken()
    console.log(token)
  }, [])

  async function refreshToken() {
    try {
      setLoading(true)
      const resp = await postRefreshToken()
      setToken(resp.token)
      console.log('success')

      return resp
    } catch (error) {
      console.log(error)
      // TODO: Toast de erro
      throw error
    } finally {
      setLoading(false)
    }
  }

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
    firstName,
    lastName,
    email,
    isActive,
    userName,
    communities,
    description,
  }: ISignUpRequestDTO) {
    try {
      setLoading(true)
      const resp = await postUser({
        firstName,
        lastName,
        email,
        userName,
        isActive,
        description,
        communities,
      })
      await signIn({ email, password: '' })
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

  async function updateUserTags(userId: number, tagsId: number[]) {
    try {
      setLoading(true)
      const resp = await putUserTags(userId, tagsId)

      return resp
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    Api.interceptors.request.use((config) => {
      if (!token) return config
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
        updateUserTags,
        refreshToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext, AuthProvider }

