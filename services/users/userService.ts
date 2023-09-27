import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const usersUrl = `${BASE_URL}/user`

export const postLogin = async (email: string, password: string) => {
    return await Api.post<unknown>(usersUrl, { email, password })
}
