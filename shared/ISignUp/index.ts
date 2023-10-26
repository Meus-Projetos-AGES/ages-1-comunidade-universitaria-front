import { z } from 'zod'
import { signUpSchema } from '../../utils/schemas/signUpSchema'
import { IGroup } from '../IGroup'
import { ITag } from '../ITag'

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
  tags: ITag[]
  groups: IGroup[]
}
