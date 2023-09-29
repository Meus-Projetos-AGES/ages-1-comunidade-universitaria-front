import { IUser } from '../../shared/IUser'
import { ISignUp } from '../../shared/ISignUp'
import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const usersUrl = `${BASE_URL}/user`

export const fetchUsers = async () => {
    const response = await Api.get<IUser[]>(usersUrl)
    return response.data
}

export const fetchUserById = async (id: string) => {
    const response = await Api.get<IUser>(`${usersUrl}/${id}`)
    return response.data
}

export const deleteUser = async (id: string) => {
    const response = await Api.delete(`${usersUrl}/${id}`)
    return response.data
}

export const postUser = async (newUser: ISignUp): Promise<ISignUp> => {
    const user: Partial<ISignUp> = {
        id: newUser.id,
        name: newUser.name,
        lastName: newUser.lastName,
        college: newUser.college,
        email: newUser.email,
        password: newUser.password,
    }
    const response = await Api.post<ISignUp>(`${usersUrl}`, user)
    return response.data
}

export const authenticateUser = async (
    loginData: ISignUp,
): Promise<IUser | { error: string }> => {
    const users = await fetchUsers()
    const user = users.find((user) => user.email === loginData.email)

    if (user) {
        if (user.password === loginData.password) {
            return user
        }
    }
    return { error: 'Usuário ou senha inválidos' }
}
