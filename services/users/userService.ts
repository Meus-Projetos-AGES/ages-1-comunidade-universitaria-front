import { ILoginRequestDTO, ILoginResponseDTO } from '../../shared/ILogin'
import { IRefreshToken } from '../../shared/IRefreshToken'
import { ISignUpRequestDTO } from '../../shared/ISignUp'
import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const usersUrl = `${BASE_URL}/user`
const loginUrl = `${BASE_URL}/login`
const refreshTokenUrl = loginUrl + '/refresh'
const userTagsUrl = `${BASE_URL}/userTags`

export const fetchUsers = async () => {
  const response = await Api.get<ILoginRequestDTO[]>(usersUrl)
  return response.data
}

export const fetchUserById = async (id: string) => {
  const response = await Api.get<ILoginRequestDTO>(`${usersUrl}/${id}`)
  return response.data
}

export const deleteUser = async (id: string) => {
  const response = await Api.delete<void>(`${usersUrl}/${id}`)
  return response.data
}

export const postLogin = async (email: string, password: string) => {
  const response = await Api.post<ILoginResponseDTO>(loginUrl, {
    email,
    password,
  })
  return response.data
}

export const postUser = async (newUser: ISignUpRequestDTO) => {
  const user: Partial<ISignUpRequestDTO> = {
    ...newUser,
  }
  const response = await Api.post<ISignUpRequestDTO>(usersUrl, user)
  return response.data
}

export const putUserTags = async (userId: number, tagsId: number[]) => {
  const response = await Api.put<number[]>(`${userTagsUrl}/${userId}`, {
    tagsId,
  })
  return response.data
}

export const postRefreshToken = async () => {
  const response = await Api.post<IRefreshToken>(refreshTokenUrl)
  return response.data
}
