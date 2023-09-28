import { IUser } from '../../shared/IUser'
import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const usersUrl = `${BASE_URL}/user`


export const fetchUserById = async (id: string) => {
    const response = await Api.get<IUser>(`${usersUrl}/${id}`)
    return response.data
}

export const fetchUsers = async () => {
    const response = await Api.get<IUser[]>(usersUrl)
    return response.data
}

export const postUser = async (createdUser: IUser) => {
    const user = {
        email: createdUser.email,
        password: createdUser.password,
    }
    const response = await Api.post<IUser>(usersUrl, user)
    return response.data
}