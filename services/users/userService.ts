import { ILogin } from '../../shared/ILogin'
import { ISignUp } from '../../shared/ISignUp'
import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const usersUrl = `${BASE_URL}/user`
const loginUrl = `${BASE_URL}/login`

export const fetchUsers = async () => {
    const response = await Api.get<ILogin[]>(usersUrl)
    return response.data
}

export const fetchUserById = async (id: string) => {
    const response = await Api.get<ILogin>(`${usersUrl}/${id}`)
    return response.data
}

export const deleteUser = async (id: string) => {
    const response = await Api.delete(`${usersUrl}/${id}`)
    return response.data
}

export const postLogin = async (email: string, password: string) => {
    return await Api.post<ILogin>(loginUrl, { email, password })
}

export const postUser = async (newUser: ISignUp): Promise<ISignUp> => {
    const user: Partial<ISignUp> = {
        fullName: `${newUser.name} ${newUser.lastName}}`,
        college: newUser.college,
        email: newUser.email,
        password: newUser.password,
    }
    const response = await Api.post<ISignUp>(`${usersUrl}`, user)
    return response.data
}
