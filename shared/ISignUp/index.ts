import { z } from 'zod'
import { signUpSchema } from '../../utils/schemas/signUpSchema'
import { IGroup } from '../IGroup'

export type ISignUp = z.infer<typeof signUpSchema>

export interface ISignUpRequestDTO {
  firstName: string
  lastName: string
  communities: string[]
  email: string
  userName: string
  description?: string
  isActive: boolean
  photoURL?: string
  tags: string[]
  groups: IGroup[]
}
