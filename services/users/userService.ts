import { IUser } from '../../shared/IUser'
import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const usersUrl = `${BASE_URL}/user`

export const postLogin = async ( IUser: IUser ): Promise<IUser> => {
    const user: Partial<IUser> = {
        email: IUser.email,
        password: IUser.password,
    }

    const response = await Api.post<IUser>(usersUrl, user)
    return response.data
}

