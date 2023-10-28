import { ISignUp } from '../../shared/ICadastroUsuario'
import { ILoginRequestDTO, ILoginResponseDTO } from '../../shared/ILogin'
import { SignUpRequestDTO } from '../../shared/ISignUp'
import { ITags } from '../../shared/ITags'
import Api from '../api'

const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL
const usersUrl = `${BASE_URL}/user`
const loginUrl = `${BASE_URL}/login`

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

export const postUser = async (newUser: ISignUp) => {
  const user: Partial<SignUpRequestDTO> = {
    fullName: `${newUser.name.trim()} ${newUser.lastName.trim()}`,
    // college: newUser.college,
    email: newUser.email,
    password: newUser.password,
    // TODO: Remover quando o MR do Rafael for aprovado
    dateOfBirth: new Date().toISOString(),
  }
  const response = await Api.post<ISignUp>(usersUrl, user)
  return response.data
}

// Nao tem como usar pq os Users nao tem tags
export const fetchUserTags = async (id: string) => {
  const response = await Api.get<ITags[]>(`${usersUrl}/${id}/tags`)
  return response.data
}
